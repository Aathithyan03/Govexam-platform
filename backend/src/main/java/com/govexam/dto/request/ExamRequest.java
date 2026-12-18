package com.govexam.dto.request;

import com.govexam.entity.Exam;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDate;

public class ExamRequest {
    @NotBlank private String title;
    @NotBlank private String shortDescription;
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
    @NotNull private Long categoryId;
    private Boolean isFeatured;

    public ExamRequest() {}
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
    public Long getCategoryId() { return categoryId; }
    public Boolean getIsFeatured() { return isFeatured; }
    public void setTitle(String v) { this.title = v; }
    public void setShortDescription(String v) { this.shortDescription = v; }
    public void setFullDescription(String v) { this.fullDescription = v; }
    public void setOrganizingBody(String v) { this.organizingBody = v; }
    public void setPostName(String v) { this.postName = v; }
    public void setTotalVacancies(Integer v) { this.totalVacancies = v; }
    public void setEducationQualification(String v) { this.educationQualification = v; }
    public void setMinAge(Integer v) { this.minAge = v; }
    public void setMaxAge(Integer v) { this.maxAge = v; }
    public void setSalaryRange(String v) { this.salaryRange = v; }
    public void setOfficialWebsite(String v) { this.officialWebsite = v; }
    public void setNotificationDate(LocalDate v) { this.notificationDate = v; }
    public void setApplicationStartDate(LocalDate v) { this.applicationStartDate = v; }
    public void setApplicationEndDate(LocalDate v) { this.applicationEndDate = v; }
    public void setExamDate(LocalDate v) { this.examDate = v; }
    public void setResultDate(LocalDate v) { this.resultDate = v; }
    public void setApplicationFee(String v) { this.applicationFee = v; }
    public void setExamMode(String v) { this.examMode = v; }
    public void setStatus(Exam.ExamStatus v) { this.status = v; }
    public void setCategoryId(Long v) { this.categoryId = v; }
    public void setIsFeatured(Boolean v) { this.isFeatured = v; }
}