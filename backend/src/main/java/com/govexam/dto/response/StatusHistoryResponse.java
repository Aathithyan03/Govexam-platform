package com.govexam.dto.response;

import com.govexam.entity.Application;
import java.time.LocalDateTime;

public class StatusHistoryResponse {
    private Application.ApplicationStatus status;
    private String remarks;
    private String changedBy;
    private LocalDateTime changedAt;

    public StatusHistoryResponse() {}

    public Application.ApplicationStatus getStatus() { return status; }
    public String getRemarks() { return remarks; }
    public String getChangedBy() { return changedBy; }
    public LocalDateTime getChangedAt() { return changedAt; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final StatusHistoryResponse r = new StatusHistoryResponse();
        public Builder status(Application.ApplicationStatus v) { r.status = v; return this; }
        public Builder remarks(String v) { r.remarks = v; return this; }
        public Builder changedBy(String v) { r.changedBy = v; return this; }
        public Builder changedAt(LocalDateTime v) { r.changedAt = v; return this; }
        public StatusHistoryResponse build() { return r; }
    }
}