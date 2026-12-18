package com.govexam.dto.response;

import java.util.Map;

public class DashboardStatsResponse {

    private long totalUsers;
    private long totalExams;
    private long totalApplications;
    private long openExams;
    private long pendingApplications;
    private long approvedApplications;
    private long rejectedApplications;
    private Map<String, Long> applicationsByCategory;
    private Map<String, Long> examsByStatus;

    public DashboardStatsResponse() {}

    // ---- Getters ----
    public long getTotalUsers() { return totalUsers; }
    public long getTotalExams() { return totalExams; }
    public long getTotalApplications() { return totalApplications; }
    public long getOpenExams() { return openExams; }
    public long getPendingApplications() { return pendingApplications; }
    public long getApprovedApplications() { return approvedApplications; }
    public long getRejectedApplications() { return rejectedApplications; }
    public Map<String, Long> getApplicationsByCategory() { return applicationsByCategory; }
    public Map<String, Long> getExamsByStatus() { return examsByStatus; }

    // ---- Setters ----
    public void setTotalUsers(long totalUsers) { this.totalUsers = totalUsers; }
    public void setTotalExams(long totalExams) { this.totalExams = totalExams; }
    public void setTotalApplications(long totalApplications) { this.totalApplications = totalApplications; }
    public void setOpenExams(long openExams) { this.openExams = openExams; }
    public void setPendingApplications(long pendingApplications) { this.pendingApplications = pendingApplications; }
    public void setApprovedApplications(long approvedApplications) { this.approvedApplications = approvedApplications; }
    public void setRejectedApplications(long rejectedApplications) { this.rejectedApplications = rejectedApplications; }
    public void setApplicationsByCategory(Map<String, Long> applicationsByCategory) { this.applicationsByCategory = applicationsByCategory; }
    public void setExamsByStatus(Map<String, Long> examsByStatus) { this.examsByStatus = examsByStatus; }

    // ---- Builder ----
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final DashboardStatsResponse r = new DashboardStatsResponse();
        public Builder totalUsers(long v) { r.totalUsers = v; return this; }
        public Builder totalExams(long v) { r.totalExams = v; return this; }
        public Builder totalApplications(long v) { r.totalApplications = v; return this; }
        public Builder openExams(long v) { r.openExams = v; return this; }
        public Builder pendingApplications(long v) { r.pendingApplications = v; return this; }
        public Builder approvedApplications(long v) { r.approvedApplications = v; return this; }
        public Builder rejectedApplications(long v) { r.rejectedApplications = v; return this; }
        public Builder applicationsByCategory(Map<String, Long> v) { r.applicationsByCategory = v; return this; }
        public Builder examsByStatus(Map<String, Long> v) { r.examsByStatus = v; return this; }
        public DashboardStatsResponse build() { return r; }
    }
}
