package com.govexam.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "applications", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"user_id", "exam_id"})
})
@EntityListeners(AuditingEntityListener.class)
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, length = 20)
    private String applicationNumber;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "exam_id", nullable = false)
    private Exam exam;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ApplicationStatus status = ApplicationStatus.SUBMITTED;

    @Column(length = 1000)
    private String adminRemarks;

    @Column(length = 1000)
    private String candidateStatement;

    @Column(length = 100)
    private String educationQualification;

    @Column(length = 20)
    private String category;

    @OneToMany(mappedBy = "application", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<Document> documents;

    @OneToMany(mappedBy = "application", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private List<ApplicationStatusHistory> statusHistory;

    private LocalDateTime submittedAt;
    private LocalDateTime reviewedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "reviewed_by")
    private User reviewedBy;

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;

    public enum ApplicationStatus {
        SUBMITTED, UNDER_REVIEW, DOCUMENTS_REQUIRED, APPROVED, REJECTED, WITHDRAWN
    }

    public Application() {}

    // ---- Getters ----
    public Long getId() { return id; }
    public String getApplicationNumber() { return applicationNumber; }
    public User getUser() { return user; }
    public Exam getExam() { return exam; }
    public ApplicationStatus getStatus() { return status; }
    public String getAdminRemarks() { return adminRemarks; }
    public String getCandidateStatement() { return candidateStatement; }
    public String getEducationQualification() { return educationQualification; }
    public String getCategory() { return category; }
    public List<Document> getDocuments() { return documents; }
    public List<ApplicationStatusHistory> getStatusHistory() { return statusHistory; }
    public LocalDateTime getSubmittedAt() { return submittedAt; }
    public LocalDateTime getReviewedAt() { return reviewedAt; }
    public User getReviewedBy() { return reviewedBy; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    // ---- Setters ----
    public void setId(Long id) { this.id = id; }
    public void setApplicationNumber(String applicationNumber) { this.applicationNumber = applicationNumber; }
    public void setUser(User user) { this.user = user; }
    public void setExam(Exam exam) { this.exam = exam; }
    public void setStatus(ApplicationStatus status) { this.status = status; }
    public void setAdminRemarks(String adminRemarks) { this.adminRemarks = adminRemarks; }
    public void setCandidateStatement(String candidateStatement) { this.candidateStatement = candidateStatement; }
    public void setEducationQualification(String educationQualification) { this.educationQualification = educationQualification; }
    public void setCategory(String category) { this.category = category; }
    public void setSubmittedAt(LocalDateTime submittedAt) { this.submittedAt = submittedAt; }
    public void setReviewedAt(LocalDateTime reviewedAt) { this.reviewedAt = reviewedAt; }
    public void setReviewedBy(User reviewedBy) { this.reviewedBy = reviewedBy; }

    // ---- Builder ----
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Application a = new Application();
        public Builder applicationNumber(String v) { a.applicationNumber = v; return this; }
        public Builder user(User v) { a.user = v; return this; }
        public Builder exam(Exam v) { a.exam = v; return this; }
        public Builder status(ApplicationStatus v) { a.status = v; return this; }
        public Builder candidateStatement(String v) { a.candidateStatement = v; return this; }
        public Builder educationQualification(String v) { a.educationQualification = v; return this; }
        public Builder category(String v) { a.category = v; return this; }
        public Builder submittedAt(LocalDateTime v) { a.submittedAt = v; return this; }
        public Application build() { return a; }
    }
}

