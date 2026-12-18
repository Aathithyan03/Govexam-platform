package com.govexam.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
@EntityListeners(AuditingEntityListener.class)
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private NotificationType type;

    private Boolean isRead = false;

    private Long relatedEntityId;

    @Column(length = 50)
    private String relatedEntityType;

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdAt;

    public enum NotificationType {
        EXAM_NOTIFICATION, APPLICATION_STATUS, SYSTEM, REMINDER
    }

    public Notification() {}

    // ---- Getters ----
    public Long getId() { return id; }
    public User getUser() { return user; }
    public String getTitle() { return title; }
    public String getMessage() { return message; }
    public NotificationType getType() { return type; }
    public Boolean getIsRead() { return isRead; }
    public Long getRelatedEntityId() { return relatedEntityId; }
    public String getRelatedEntityType() { return relatedEntityType; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    // ---- Setters ----
    public void setId(Long id) { this.id = id; }
    public void setUser(User user) { this.user = user; }
    public void setTitle(String title) { this.title = title; }
    public void setMessage(String message) { this.message = message; }
    public void setType(NotificationType type) { this.type = type; }
    public void setIsRead(Boolean isRead) { this.isRead = isRead; }
    public void setRelatedEntityId(Long relatedEntityId) { this.relatedEntityId = relatedEntityId; }
    public void setRelatedEntityType(String relatedEntityType) { this.relatedEntityType = relatedEntityType; }

    // ---- Builder ----
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Notification n = new Notification();
        public Builder user(User v) { n.user = v; return this; }
        public Builder title(String v) { n.title = v; return this; }
        public Builder message(String v) { n.message = v; return this; }
        public Builder type(NotificationType v) { n.type = v; return this; }
        public Builder relatedEntityId(Long v) { n.relatedEntityId = v; return this; }
        public Builder relatedEntityType(String v) { n.relatedEntityType = v; return this; }
        public Notification build() { return n; }
    }
}