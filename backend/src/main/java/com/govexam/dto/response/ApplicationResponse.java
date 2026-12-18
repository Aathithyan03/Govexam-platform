package com.govexam.dto.response;

import com.govexam.entity.Application;
import java.time.LocalDateTime;
import java.util.List;

public class ApplicationResponse {
    private Long id;
    private String applicationNumber;
    private Long examId;
    private String examTitle;
    private String organizingBody;
    private Application.ApplicationStatus status;
    private String adminRemarks;
    private String candidateStatement;
    private String educationQualification;
    private String category;
    private LocalDateTime submittedAt;
    private LocalDateTime reviewedAt;
    private List<StatusHistoryResponse> statusHistory;
    private List<DocumentResponse> documents;

    public ApplicationResponse() {}

    public Long getId() { return id; }
    public String getApplicationNumber() { return applicationNumber; }
    public Long getExamId() { return examId; }
    public String getExamTitle() { return examTitle; }
    public String getOrganizingBody() { return organizingBody; }
    public Application.ApplicationStatus getStatus() { return status; }
    public String getAdminRemarks() { return adminRemarks; }
    public String getCandidateStatement() { return candidateStatement; }
    public String getEducationQualification() { return educationQualification; }
    public String getCategory() { return category; }
    public LocalDateTime getSubmittedAt() { return submittedAt; }
    public LocalDateTime getReviewedAt() { return reviewedAt; }
    public List<StatusHistoryResponse> getStatusHistory() { return statusHistory; }
    public List<DocumentResponse> getDocuments() { return documents; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final ApplicationResponse r = new ApplicationResponse();
        public Builder id(Long v) { r.id = v; return this; }
        public Builder applicationNumber(String v) { r.applicationNumber = v; return this; }
        public Builder examId(Long v) { r.examId = v; return this; }
        public Builder examTitle(String v) { r.examTitle = v; return this; }
        public Builder organizingBody(String v) { r.organizingBody = v; return this; }
        public Builder status(Application.ApplicationStatus v) { r.status = v; return this; }
        public Builder adminRemarks(String v) { r.adminRemarks = v; return this; }
        public Builder candidateStatement(String v) { r.candidateStatement = v; return this; }
        public Builder educationQualification(String v) { r.educationQualification = v; return this; }
        public Builder category(String v) { r.category = v; return this; }
        public Builder submittedAt(LocalDateTime v) { r.submittedAt = v; return this; }
        public Builder reviewedAt(LocalDateTime v) { r.reviewedAt = v; return this; }
        public Builder statusHistory(List<StatusHistoryResponse> v) { r.statusHistory = v; return this; }
        public Builder documents(List<DocumentResponse> v) { r.documents = v; return this; }
        public ApplicationResponse build() { return r; }
    }
}