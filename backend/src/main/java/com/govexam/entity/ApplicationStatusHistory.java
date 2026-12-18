package com.govexam.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "application_status_history")
@EntityListeners(AuditingEntityListener.class)
public class ApplicationStatusHistory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "application_id", nullable = false)
    private Application application;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Application.ApplicationStatus status;

    @Column(length = 500)
    private String remarks;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "changed_by")
    private User changedBy;

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime changedAt;

    public ApplicationStatusHistory() {}

    // ---- Getters ----
    public Long getId() { return id; }
    public Application getApplication() { return application; }
    public Application.ApplicationStatus getStatus() { return status; }
    public String getRemarks() { return remarks; }
    public User getChangedBy() { return changedBy; }
    public LocalDateTime getChangedAt() { return changedAt; }

    // ---- Setters ----
    public void setApplication(Application application) { this.application = application; }
    public void setStatus(Application.ApplicationStatus status) { this.status = status; }
    public void setRemarks(String remarks) { this.remarks = remarks; }
    public void setChangedBy(User changedBy) { this.changedBy = changedBy; }

    // ---- Builder ----
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final ApplicationStatusHistory h = new ApplicationStatusHistory();
        public Builder application(Application v) { h.application = v; return this; }
        public Builder status(Application.ApplicationStatus v) { h.status = v; return this; }
        public Builder remarks(String v) { h.remarks = v; return this; }
        public Builder changedBy(User v) { h.changedBy = v; return this; }
        public ApplicationStatusHistory build() { return h; }
    }
}