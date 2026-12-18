package com.govexam.dto.request;

import jakarta.validation.constraints.NotNull;

public class ApplicationRequest {

    @NotNull
    private Long examId;

    private String candidateStatement;
    private String educationQualification;
    private String category;

    public ApplicationRequest() {}

    public Long getExamId() { return examId; }
    public String getCandidateStatement() { return candidateStatement; }
    public String getEducationQualification() { return educationQualification; }
    public String getCategory() { return category; }

    public void setExamId(Long examId) { this.examId = examId; }
    public void setCandidateStatement(String candidateStatement) { this.candidateStatement = candidateStatement; }
    public void setEducationQualification(String educationQualification) { this.educationQualification = educationQualification; }
    public void setCategory(String category) { this.category = category; }
}