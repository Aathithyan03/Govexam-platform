
package com.govexam.service;

import com.govexam.dto.request.ExamRequest;
import com.govexam.dto.response.ExamResponse;
import com.govexam.entity.Category;
import com.govexam.entity.Exam;
import com.govexam.entity.User;
import com.govexam.exception.ResourceNotFoundException;
import com.govexam.repository.ApplicationRepository;
import com.govexam.repository.CategoryRepository;
import com.govexam.repository.ExamRepository;
import com.govexam.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ExamService {

    private final ExamRepository examRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;

    @Autowired
    public ExamService(ExamRepository examRepository,
                       CategoryRepository categoryRepository,
                       UserRepository userRepository,
                       ApplicationRepository applicationRepository) {
        this.examRepository = examRepository;
        this.categoryRepository = categoryRepository;
        this.userRepository = userRepository;
        this.applicationRepository = applicationRepository;
    }

    // Get all active exams with optional filters
    @Transactional(readOnly = true)
    public Page<ExamResponse> getAllExams(String keyword,
                                          Long categoryId,
                                          Exam.ExamStatus status,
                                          Pageable pageable,
                                          Long currentUserId) {
        Page<Exam> exams;

        if (keyword != null || categoryId != null || status != null) {
            exams = examRepository.searchAndFilter(
                    keyword, categoryId, status, pageable);
        } else {
            exams = examRepository.findByIsActiveTrue(pageable);
        }

        return exams.map(exam -> mapToResponse(exam, currentUserId));
    }

    // Get exam by ID
    @Transactional(readOnly = true)
    public ExamResponse getExamById(Long id, Long currentUserId) {
        Exam exam = examRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Exam", id));

        return mapToResponse(exam, currentUserId);
    }

    // Get featured exams
    @Transactional(readOnly = true)
    public List<ExamResponse> getFeaturedExams(Long currentUserId) {
        return examRepository
                .findByIsFeaturedTrueAndIsActiveTrueOrderByCreatedAtDesc()
                .stream()
                .map(exam -> mapToResponse(exam, currentUserId))
                .collect(Collectors.toList());
    }

    // Create exam
    @Transactional
    public ExamResponse createExam(ExamRequest request, String creatorEmail) {
        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category", request.getCategoryId()));

        User creator = userRepository.findByEmail(creatorEmail)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User not found"));

        Exam exam = Exam.builder()
                .title(request.getTitle())
                .shortDescription(request.getShortDescription())
                .fullDescription(request.getFullDescription())
                .organizingBody(request.getOrganizingBody())
                .postName(request.getPostName())
                .totalVacancies(request.getTotalVacancies())
                .educationQualification(request.getEducationQualification())
                .minAge(request.getMinAge())
                .maxAge(request.getMaxAge())
                .salaryRange(request.getSalaryRange())
                .officialWebsite(request.getOfficialWebsite())
                .notificationDate(request.getNotificationDate())
                .applicationStartDate(request.getApplicationStartDate())
                .applicationEndDate(request.getApplicationEndDate())
                .examDate(request.getExamDate())
                .resultDate(request.getResultDate())
                .applicationFee(request.getApplicationFee())
                .examMode(request.getExamMode())
                .status(request.getStatus() != null
                        ? request.getStatus()
                        : Exam.ExamStatus.UPCOMING)
                .category(category)
                .createdBy(creator)
                .isFeatured(request.getIsFeatured() != null
                        ? request.getIsFeatured()
                        : false)
                .build();

        return mapToResponse(examRepository.save(exam), null);
    }

    // Update exam
    @Transactional
    public ExamResponse updateExam(Long id, ExamRequest request) {
        Exam exam = examRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Exam", id));

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() ->
                        new ResourceNotFoundException("Category", request.getCategoryId()));

        exam.setTitle(request.getTitle());
        exam.setShortDescription(request.getShortDescription());
        exam.setFullDescription(request.getFullDescription());
        exam.setOrganizingBody(request.getOrganizingBody());
        exam.setPostName(request.getPostName());
        exam.setTotalVacancies(request.getTotalVacancies());
        exam.setEducationQualification(request.getEducationQualification());
        exam.setMinAge(request.getMinAge());
        exam.setMaxAge(request.getMaxAge());
        exam.setSalaryRange(request.getSalaryRange());
        exam.setOfficialWebsite(request.getOfficialWebsite());
        exam.setNotificationDate(request.getNotificationDate());
        exam.setApplicationStartDate(request.getApplicationStartDate());
        exam.setApplicationEndDate(request.getApplicationEndDate());
        exam.setExamDate(request.getExamDate());
        exam.setResultDate(request.getResultDate());
        exam.setApplicationFee(request.getApplicationFee());
        exam.setExamMode(request.getExamMode());
        exam.setStatus(request.getStatus());
        exam.setCategory(category);

        if (request.getIsFeatured() != null) {
            exam.setIsFeatured(request.getIsFeatured());
        }

        return mapToResponse(examRepository.save(exam), null);
    }

    // Soft delete exam
    @Transactional
    public void deleteExam(Long id) {
        Exam exam = examRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Exam", id));

        exam.setIsActive(false);
        examRepository.save(exam);
    }

    // Save or unsave exam
    @Transactional
    public void toggleSaveExam(Long examId, Long userId) {
        Exam exam = examRepository.findById(examId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Exam", examId));

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User", userId));

        if (exam.getSavedByUsers().contains(user)) {
            exam.getSavedByUsers().remove(user);
        } else {
            exam.getSavedByUsers().add(user);
        }

        examRepository.save(exam);
    }

    // Get saved exams
    @Transactional(readOnly = true)
    public Page<ExamResponse> getSavedExams(Long userId, Pageable pageable) {
        return examRepository.findSavedExamsByUserId(userId, pageable)
                .map(exam -> mapToResponse(exam, userId));
    }

    // Convert Exam entity into ExamResponse
    private ExamResponse mapToResponse(Exam exam, Long userId) {
        boolean isSaved = false;
        boolean hasApplied = false;

        if (userId != null) {
            isSaved = exam.getSavedByUsers()
                    .stream()
                    .anyMatch(user -> user.getId().equals(userId));

            hasApplied = applicationRepository
                    .existsByUserIdAndExamId(userId, exam.getId());
        }

        return ExamResponse.builder()
                .id(exam.getId())
                .title(exam.getTitle())
                .shortDescription(exam.getShortDescription())
                .fullDescription(exam.getFullDescription())
                .organizingBody(exam.getOrganizingBody())
                .postName(exam.getPostName())
                .totalVacancies(exam.getTotalVacancies())
                .educationQualification(exam.getEducationQualification())
                .minAge(exam.getMinAge())
                .maxAge(exam.getMaxAge())
                .salaryRange(exam.getSalaryRange())
                .officialWebsite(exam.getOfficialWebsite())
                .notificationDate(exam.getNotificationDate())
                .applicationStartDate(exam.getApplicationStartDate())
                .applicationEndDate(exam.getApplicationEndDate())
                .examDate(exam.getExamDate())
                .resultDate(exam.getResultDate())
                .applicationFee(exam.getApplicationFee())
                .examMode(exam.getExamMode())
                .status(exam.getStatus())
                .categoryName(exam.getCategory() != null
                        ? exam.getCategory().getName()
                        : null)
                .categoryId(exam.getCategory() != null
                        ? exam.getCategory().getId()
                        : null)
                .isFeatured(exam.getIsFeatured())
                .isSaved(isSaved)
                .hasApplied(hasApplied)
                .createdAt(exam.getCreatedAt())
                .build();
    }
}
