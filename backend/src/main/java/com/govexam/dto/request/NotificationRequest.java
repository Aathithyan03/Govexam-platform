package com.govexam.dto.request;

import com.govexam.entity.Notification;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class NotificationRequest {
    @NotNull private Long userId;
    @NotBlank private String title;
    @NotBlank private String message;
    @NotNull private Notification.NotificationType type;
    private Long relatedEntityId;
    private String relatedEntityType;

    public NotificationRequest() {}
    public Long getUserId() { return userId; }
    public String getTitle() { return title; }
    public String getMessage() { return message; }
    public Notification.NotificationType getType() { return type; }
    public Long getRelatedEntityId() { return relatedEntityId; }
    public String getRelatedEntityType() { return relatedEntityType; }
    public void setUserId(Long userId) { this.userId = userId; }
    public void setTitle(String title) { this.title = title; }
    public void setMessage(String message) { this.message = message; }
    public void setType(Notification.NotificationType type) { this.type = type; }
    public void setRelatedEntityId(Long relatedEntityId) { this.relatedEntityId = relatedEntityId; }
    public void setRelatedEntityType(String relatedEntityType) { this.relatedEntityType = relatedEntityType; }
}
