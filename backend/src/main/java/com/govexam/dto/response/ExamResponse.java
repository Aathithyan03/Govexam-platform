package com.govexam.dto.response;

import com.govexam.entity.Exam;
import java.time.LocalDate;
import java.time.LocalDateTime;

public class ExamResponse {

    private Long id;
    private String title;
    private String shortDescription;
    private String fullDescription;
    private String organizingBody;
    private String postName;
    private Integer totalVacancies;
    private String educationQualification;
    private Integer minAge;
    private Integer maxAge;
    private String salaryRange;
    private String officialWebsite;
    private LocalDate notificationDate;
    private LocalDate applicationStartDate;
    private LocalDate applicationEndDate;
    private LocalDate examDate;
    private LocalDate resultDate;
    private String applicationFee;
    private String examMode;
    private Exam.ExamStatus status;
    private String categoryName;
    private Long categoryId;
    private Boolean isFeatured;
    private Boolean isSaved;
    private Boolean hasApplied;
    private LocalDateTime createdAt;

    public ExamResponse() {}

    // ---- Getters ----
    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getShortDescription() { return shortDescription; }
    public String getFullDescription() { return fullDescription; }
    public String getOrganizingBody() { return organizingBody; }
    public String getPostName() { return postName; }
    public Integer getTotalVacancies() { return totalVacancies; }
    public String getEducationQualification() { return educationQualification; }
    public Integer getMinAge() { return minAge; }
    public Integer getMaxAge() { return maxAge; }
    public String getSalaryRange() { return salaryRange; }
    public String getOfficialWebsite() { return officialWebsite; }
    public LocalDate getNotificationDate() { return notificationDate; }
    public LocalDate getApplicationStartDate() { return applicationStartDate; }
    public LocalDate getApplicationEndDate() { return applicationEndDate; }
    public LocalDate getExamDate() { return examDate; }
    public LocalDate getResultDate() { return resultDate; }
    public String getApplicationFee() { return applicationFee; }
    public String getExamMode() { return examMode; }
    public Exam.ExamStatus getStatus() { return status; }
    public String getCategoryName() { return categoryName; }
    public Long getCategoryId() { return categoryId; }
    public Boolean getIsFeatured() { return isFeatured; }
    public Boolean getIsSaved() { return isSaved; }
    public Boolean getHasApplied() { return hasApplied; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // ---- Setters ----
    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setShortDescription(String shortDescription) { this.shortDescription = shortDescription; }
    public void setFullDescription(String fullDescription) { this.fullDescription = fullDescription; }
    public void setOrganizingBody(String organizingBody) { this.organizingBody = organizingBody; }
    public void setPostName(String postName) { this.postName = postName; }
    public void setTotalVacancies(Integer totalVacancies) { this.totalVacancies = totalVacancies; }
    public void setEducationQualification(String educationQualification) { this.educationQualification = educationQualification; }
    public void setMinAge(Integer minAge) { this.minAge = minAge; }
    public void setMaxAge(Integer maxAge) { this.maxAge = maxAge; }
    public void setSalaryRange(String salaryRange) { this.salaryRange = salaryRange; }
    public void setOfficialWebsite(String officialWebsite) { this.officialWebsite = officialWebsite; }
    public void setNotificationDate(LocalDate notificationDate) { this.notificationDate = notificationDate; }
    public void setApplicationStartDate(LocalDate applicationStartDate) { this.applicationStartDate = applicationStartDate; }
    public void setApplicationEndDate(LocalDate applicationEndDate) { this.applicationEndDate = applicationEndDate; }
    public void setExamDate(LocalDate examDate) { this.examDate = examDate; }
    public void setResultDate(LocalDate resultDate) { this.resultDate = resultDate; }
    public void setApplicationFee(String applicationFee) { this.applicationFee = applicationFee; }
    public void setExamMode(String examMode) { this.examMode = examMode; }
    public void setStatus(Exam.ExamStatus status) { this.status = status; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }
    public void setCategoryId(Long categoryId) { this.categoryId = categoryId; }
    public void setIsFeatured(Boolean isFeatured) { this.isFeatured = isFeatured; }
    public void setIsSaved(Boolean isSaved) { this.isSaved = isSaved; }
    public void setHasApplied(Boolean hasApplied) { this.hasApplied = hasApplied; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    // ---- Builder ----
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final ExamResponse r = new ExamResponse();
        public Builder id(Long v) { r.id = v; return this; }
        public Builder title(String v) { r.title = v; return this; }
        public Builder shortDescription(String v) { r.shortDescription = v; return this; }
        public Builder fullDescription(String v) { r.fullDescription = v; return this; }
        public Builder organizingBody(String v) { r.organizingBody = v; return this; }
        public Builder postName(String v) { r.postName = v; return this; }
        public Builder totalVacancies(Integer v) { r.totalVacancies = v; return this; }
        public Builder educationQualification(String v) { r.educationQualification = v; return this; }
        public Builder minAge(Integer v) { r.minAge = v; return this; }
        public Builder maxAge(Integer v) { r.maxAge = v; return this; }
        public Builder salaryRange(String v) { r.salaryRange = v; return this; }
        public Builder officialWebsite(String v) { r.officialWebsite = v; return this; }
        public Builder notificationDate(LocalDate v) { r.notificationDate = v; return this; }
        public Builder applicationStartDate(LocalDate v) { r.applicationStartDate = v; return this; }
        public Builder applicationEndDate(LocalDate v) { r.applicationEndDate = v; return this; }
        public Builder examDate(LocalDate v) { r.examDate = v; return this; }
        public Builder resultDate(LocalDate v) { r.resultDate = v; return this; }
        public Builder applicationFee(String v) { r.applicationFee = v; return this; }
        public Builder examMode(String v) { r.examMode = v; return this; }
        public Builder status(Exam.ExamStatus v) { r.status = v; return this; }
        public Builder categoryName(String v) { r.categoryName = v; return this; }
        public Builder categoryId(Long v) { r.categoryId = v; return this; }
        public Builder isFeatured(Boolean v) { r.isFeatured = v; return this; }
        public Builder isSaved(Boolean v) { r.isSaved = v; return this; }
        public Builder hasApplied(Boolean v) { r.hasApplied = v; return this; }
        public Builder createdAt(LocalDateTime v) { r.createdAt = v; return this; }
        public ExamResponse build() { return r; }
    }
}
