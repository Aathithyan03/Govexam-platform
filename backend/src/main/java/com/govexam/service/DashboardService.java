package com.govexam.service;

import com.govexam.dto.response.DashboardStatsResponse;
import com.govexam.entity.Application;
import com.govexam.entity.Exam;
import com.govexam.repository.ApplicationRepository;
import com.govexam.repository.ExamRepository;
import com.govexam.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class DashboardService {

    private final UserRepository userRepository;
    private final ExamRepository examRepository;
    private final ApplicationRepository applicationRepository;

    @Autowired
    public DashboardService(UserRepository userRepository, ExamRepository examRepository,
                             ApplicationRepository applicationRepository) {
        this.userRepository = userRepository;
        this.examRepository = examRepository;
        this.applicationRepository = applicationRepository;
    }

    public DashboardStatsResponse getAdminDashboardStats() {
        long totalUsers = userRepository.countActiveUsers();
        long totalExams = examRepository.count();
        long totalApplications = applicationRepository.countTotalApplications();
        long openExams = examRepository.countByStatus(Exam.ExamStatus.OPEN);
        long pendingApplications = applicationRepository.countByStatus(Application.ApplicationStatus.SUBMITTED)
                + applicationRepository.countByStatus(Application.ApplicationStatus.UNDER_REVIEW);
        long approvedApplications = applicationRepository.countByStatus(Application.ApplicationStatus.APPROVED);
        long rejectedApplications = applicationRepository.countByStatus(Application.ApplicationStatus.REJECTED);

        Map<String, Long> appsByCategory = applicationRepository.countApplicationsByCategory()
                .stream().collect(Collectors.toMap(arr -> (String) arr[0], arr -> (Long) arr[1]));

        Map<String, Long> examsByStatus = new HashMap<>();
        Arrays.stream(Exam.ExamStatus.values()).forEach(status ->
                examsByStatus.put(status.name(), examRepository.countByStatus(status)));

        return DashboardStatsResponse.builder()
                .totalUsers(totalUsers).totalExams(totalExams).totalApplications(totalApplications)
                .openExams(openExams).pendingApplications(pendingApplications)
                .approvedApplications(approvedApplications).rejectedApplications(rejectedApplications)
                .applicationsByCategory(appsByCategory).examsByStatus(examsByStatus).build();
    }
}
