package com.govexam.service;

import com.govexam.dto.request.ApplicationRequest;
import com.govexam.dto.request.ApplicationStatusUpdateRequest;
import com.govexam.dto.response.*;
import com.govexam.entity.*;
import com.govexam.exception.BadRequestException;
import com.govexam.exception.DuplicateResourceException;
import com.govexam.exception.ResourceNotFoundException;
import com.govexam.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final ExamRepository examRepository;
    private final UserRepository userRepository;
    private final ApplicationStatusHistoryRepository historyRepository;
    private final NotificationService notificationService;
    private final EmailService emailService;

    @Autowired
    public ApplicationService(ApplicationRepository applicationRepository,
                               ExamRepository examRepository,
                               UserRepository userRepository,
                               ApplicationStatusHistoryRepository historyRepository,
                               NotificationService notificationService,
                               EmailService emailService) {
        this.applicationRepository = applicationRepository;
        this.examRepository = examRepository;
        this.userRepository = userRepository;
        this.historyRepository = historyRepository;
        this.notificationService = notificationService;
        this.emailService = emailService;
    }

    @Transactional
    public ApplicationResponse applyForExam(Long userId, ApplicationRequest request) {
        if (applicationRepository.existsByUserIdAndExamId(userId, request.getExamId())) {
            throw new DuplicateResourceException("You have already applied for this exam");
        }
        Exam exam = examRepository.findById(request.getExamId())
                .orElseThrow(() -> new ResourceNotFoundException("Exam", request.getExamId()));
        if (exam.getStatus() != Exam.ExamStatus.OPEN) {
            throw new BadRequestException("This exam is not currently accepting applications");
        }
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));

        String appNumber = generateApplicationNumber();
        Application application = Application.builder()
                .applicationNumber(appNumber).user(user).exam(exam)
                .status(Application.ApplicationStatus.SUBMITTED)
                .candidateStatement(request.getCandidateStatement())
                .educationQualification(request.getEducationQualification())
                .category(request.getCategory())
                .submittedAt(LocalDateTime.now()).build();

        Application saved = applicationRepository.save(application);

        ApplicationStatusHistory history = new ApplicationStatusHistory();
        history.setApplication(saved);
        history.setStatus(Application.ApplicationStatus.SUBMITTED);
        history.setRemarks("Application submitted successfully");
        history.setChangedBy(user);
        historyRepository.save(history);

        notificationService.createNotification(userId, "Application Submitted",
                "Your application for " + exam.getTitle() + " (No: " + appNumber + ") has been submitted.",
                Notification.NotificationType.APPLICATION_STATUS, saved.getId(), "APPLICATION");
        emailService.sendApplicationStatusEmail(user.getEmail(), user.getFullName(),
                exam.getTitle(), appNumber, "SUBMITTED", "Your application has been received.");

        return mapToResponse(saved);
    }

    public Page<ApplicationResponse> getMyApplications(Long userId, Pageable pageable) {
        return applicationRepository.findByUserId(userId, pageable).map(this::mapToResponse);
    }

    public ApplicationResponse getApplicationById(Long id, Long userId) {
        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application", id));
        if (!application.getUser().getId().equals(userId)) {
            throw new BadRequestException("Access denied");
        }
        return mapToResponse(application);
    }

    public Page<ApplicationResponse> getAllApplications(Pageable pageable) {
        return applicationRepository.findAll(pageable).map(this::mapToResponse);
    }

    public Page<ApplicationResponse> getApplicationsByExam(Long examId, Pageable pageable) {
        return applicationRepository.findByExamId(examId, pageable).map(this::mapToResponse);
    }

    @Transactional
    public ApplicationResponse updateApplicationStatus(Long id, ApplicationStatusUpdateRequest request, String adminEmail) {
        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application", id));
        User admin = userRepository.findByEmail(adminEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        application.setStatus(request.getStatus());
        application.setAdminRemarks(request.getAdminRemarks());
        application.setReviewedAt(LocalDateTime.now());
        application.setReviewedBy(admin);
        applicationRepository.save(application);

        ApplicationStatusHistory hist = new ApplicationStatusHistory();
        hist.setApplication(application);
        hist.setStatus(request.getStatus());
        hist.setRemarks(request.getAdminRemarks());
        hist.setChangedBy(admin);
        historyRepository.save(hist);

        User candidate = application.getUser();
        notificationService.createNotification(candidate.getId(), "Application Status Updated",
                "Your application for " + application.getExam().getTitle() + " is now: " + request.getStatus(),
                Notification.NotificationType.APPLICATION_STATUS, id, "APPLICATION");
        emailService.sendApplicationStatusEmail(candidate.getEmail(), candidate.getFullName(),
                application.getExam().getTitle(), application.getApplicationNumber(),
                request.getStatus().name(), request.getAdminRemarks());

        return mapToResponse(application);
    }

    @Transactional
    public void withdrawApplication(Long id, Long userId) {
        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application", id));
        if (!application.getUser().getId().equals(userId)) {
            throw new BadRequestException("Access denied");
        }
        if (application.getStatus() == Application.ApplicationStatus.APPROVED) {
            throw new BadRequestException("Cannot withdraw an approved application");
        }
        application.setStatus(Application.ApplicationStatus.WITHDRAWN);
        applicationRepository.save(application);
    }

    private String generateApplicationNumber() {
        String year = String.valueOf(LocalDateTime.now().getYear());
        String uid = UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        return "GE" + year + uid;
    }

    private ApplicationResponse mapToResponse(Application app) {
        List<StatusHistoryResponse> history = historyRepository
                .findByApplicationIdOrderByChangedAtAsc(app.getId())
                .stream().map(h -> StatusHistoryResponse.builder()
                        .status(h.getStatus()).remarks(h.getRemarks())
                        .changedBy(h.getChangedBy() != null ? h.getChangedBy().getFullName() : "System")
                        .changedAt(h.getChangedAt()).build())
                .collect(Collectors.toList());

        List<DocumentResponse> docs = app.getDocuments() != null
                ? app.getDocuments().stream().map(d -> DocumentResponse.builder()
                        .id(d.getId()).documentType(d.getDocumentType())
                        .fileName(d.getFileName()).contentType(d.getContentType())
                        .fileSize(d.getFileSize()).isVerified(d.getIsVerified())
                        .uploadedAt(d.getUploadedAt()).build()).collect(Collectors.toList())
                : List.of();

        return ApplicationResponse.builder()
                .id(app.getId()).applicationNumber(app.getApplicationNumber())
                .examId(app.getExam().getId()).examTitle(app.getExam().getTitle())
                .organizingBody(app.getExam().getOrganizingBody()).status(app.getStatus())
                .adminRemarks(app.getAdminRemarks()).candidateStatement(app.getCandidateStatement())
                .educationQualification(app.getEducationQualification()).category(app.getCategory())
                .submittedAt(app.getSubmittedAt()).reviewedAt(app.getReviewedAt())
                .statusHistory(history).documents(docs).build();
    }
}
