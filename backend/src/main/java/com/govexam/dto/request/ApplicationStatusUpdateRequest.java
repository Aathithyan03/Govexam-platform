package com.govexam.dto.request;

import com.govexam.entity.Application;
import jakarta.validation.constraints.NotNull;

public class ApplicationStatusUpdateRequest {

    @NotNull
    private Application.ApplicationStatus status;

    private String adminRemarks;

    public ApplicationStatusUpdateRequest() {}

    public Application.ApplicationStatus getStatus() { return status; }
    public String getAdminRemarks() { return adminRemarks; }

    public void setStatus(Application.ApplicationStatus status) { this.status = status; }
    public void setAdminRemarks(String adminRemarks) { this.adminRemarks = adminRemarks; }
}