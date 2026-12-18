package com.govexam.controller;

import com.govexam.dto.request.ApplicationRequest;
import com.govexam.dto.request.ApplicationStatusUpdateRequest;
import com.govexam.dto.response.ApiResponse;
import com.govexam.dto.response.ApplicationResponse;
import com.govexam.repository.UserRepository;
import com.govexam.service.ApplicationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@Tag(name = "Applications", description = "Exam application management")
@SecurityRequirement(name = "Bearer Authentication")
public class ApplicationController {

    private final ApplicationService applicationService;
    private final UserRepository userRepository;

    public ApplicationController(ApplicationService applicationService, UserRepository userRepository) {
        this.applicationService = applicationService;
        this.userRepository = userRepository;
    }

    @PostMapping("/candidate/applications")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Apply for an exam")
    public ResponseEntity<ApplicationResponse> applyForExam(
            @Valid @RequestBody ApplicationRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = getUserId(userDetails);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(applicationService.applyForExam(userId, request));
    }

    @GetMapping("/candidate/applications")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Get my applications")
    public ResponseEntity<Page<ApplicationResponse>> getMyApplications(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal UserDetails userDetails) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("submittedAt").descending());
        return ResponseEntity.ok(applicationService.getMyApplications(getUserId(userDetails), pageable));
    }

    @GetMapping("/candidate/applications/{id}")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Get application details")
    public ResponseEntity<ApplicationResponse> getApplicationById(@PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(applicationService.getApplicationById(id, getUserId(userDetails)));
    }

    @PostMapping("/candidate/applications/{id}/withdraw")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Withdraw an application")
    public ResponseEntity<ApiResponse<String>> withdrawApplication(@PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        applicationService.withdrawApplication(id, getUserId(userDetails));
        return ResponseEntity.ok(ApiResponse.success("Application withdrawn successfully", null));
    }

    @GetMapping("/admin/applications")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get all applications [Admin]")
    public ResponseEntity<Page<ApplicationResponse>> getAllApplications(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("submittedAt").descending());
        return ResponseEntity.ok(applicationService.getAllApplications(pageable));
    }

    @GetMapping("/admin/applications/exam/{examId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get applications by exam [Admin]")
    public ResponseEntity<Page<ApplicationResponse>> getApplicationsByExam(@PathVariable Long examId,
            @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "20") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("submittedAt").descending());
        return ResponseEntity.ok(applicationService.getApplicationsByExam(examId, pageable));
    }

    @PatchMapping("/admin/applications/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update application status [Admin]")
    public ResponseEntity<ApplicationResponse> updateStatus(@PathVariable Long id,
            @Valid @RequestBody ApplicationStatusUpdateRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(applicationService.updateApplicationStatus(id, request, userDetails.getUsername()));
    }

    private Long getUserId(UserDetails userDetails) {
        return userRepository.findByEmail(userDetails.getUsername()).map(u -> u.getId()).orElse(null);
    }
}
