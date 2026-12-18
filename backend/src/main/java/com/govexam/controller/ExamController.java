package com.govexam.controller;

import com.govexam.dto.request.ExamRequest;
import com.govexam.dto.response.ApiResponse;
import com.govexam.dto.response.ExamResponse;
import com.govexam.entity.Exam;
import com.govexam.repository.UserRepository;
import com.govexam.service.ExamService;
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

import java.util.List;

@RestController
@Tag(name = "Exams", description = "Exam management and search")
@SecurityRequirement(name = "Bearer Authentication")
public class ExamController {

    private final ExamService examService;
    private final UserRepository userRepository;

    public ExamController(ExamService examService, UserRepository userRepository) {
        this.examService = examService;
        this.userRepository = userRepository;
    }

    @GetMapping("/exams/public")
    @Operation(summary = "Get all active exams (public)")
    public ResponseEntity<Page<ExamResponse>> getPublicExams(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) Exam.ExamStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ResponseEntity.ok(examService.getAllExams(keyword, categoryId, status, pageable, null));
    }

    @GetMapping("/exams")
    @Operation(summary = "Get all exams with personalization")
    public ResponseEntity<Page<ExamResponse>> getExams(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) Long categoryId,
            @RequestParam(required = false) Exam.ExamStatus status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = getUserId(userDetails);
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ResponseEntity.ok(examService.getAllExams(keyword, categoryId, status, pageable, userId));
    }

    @GetMapping("/exams/{id}")
    @Operation(summary = "Get exam by ID")
    public ResponseEntity<ExamResponse> getExamById(@PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = userDetails != null ? getUserId(userDetails) : null;
        return ResponseEntity.ok(examService.getExamById(id, userId));
    }

    @GetMapping("/exams/featured")
    @Operation(summary = "Get featured exams")
    public ResponseEntity<List<ExamResponse>> getFeaturedExams(
            @AuthenticationPrincipal UserDetails userDetails) {
        Long userId = userDetails != null ? getUserId(userDetails) : null;
        return ResponseEntity.ok(examService.getFeaturedExams(userId));
    }

    @PostMapping("/admin/exams")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Create a new exam [Admin]")
    public ResponseEntity<ExamResponse> createExam(@Valid @RequestBody ExamRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(examService.createExam(request, userDetails.getUsername()));
    }

    @PutMapping("/admin/exams/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update an exam [Admin]")
    public ResponseEntity<ExamResponse> updateExam(@PathVariable Long id,
            @Valid @RequestBody ExamRequest request) {
        return ResponseEntity.ok(examService.updateExam(id, request));
    }

    @DeleteMapping("/admin/exams/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete an exam [Admin]")
    public ResponseEntity<ApiResponse<String>> deleteExam(@PathVariable Long id) {
        examService.deleteExam(id);
        return ResponseEntity.ok(ApiResponse.success("Exam deleted successfully", null));
    }

    @PostMapping("/candidate/exams/{id}/save")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Save/unsave an exam [Candidate]")
    public ResponseEntity<ApiResponse<String>> toggleSaveExam(@PathVariable Long id,
            @AuthenticationPrincipal UserDetails userDetails) {
        examService.toggleSaveExam(id, getUserId(userDetails));
        return ResponseEntity.ok(ApiResponse.success("Exam save status toggled", null));
    }

    @GetMapping("/candidate/exams/saved")
    @PreAuthorize("hasRole('CANDIDATE')")
    @Operation(summary = "Get saved exams [Candidate]")
    public ResponseEntity<Page<ExamResponse>> getSavedExams(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @AuthenticationPrincipal UserDetails userDetails) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ResponseEntity.ok(examService.getSavedExams(getUserId(userDetails), pageable));
    }

    private Long getUserId(UserDetails userDetails) {
        if (userDetails == null) return null;
        return userRepository.findByEmail(userDetails.getUsername()).map(u -> u.getId()).orElse(null);
    }
}
