package com.govexam.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import java.time.LocalDateTime;

@Entity
@Table(name = "documents")
@EntityListeners(AuditingEntityListener.class)
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "application_id")
    private Application application;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private DocumentType documentType;

    @Column(nullable = false, length = 300)
    private String fileName;

    @Column(nullable = false, length = 500)
    private String filePath;

    @Column(length = 100)
    private String contentType;

    private Long fileSize;

    private Boolean isVerified = false;

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime uploadedAt;

    public enum DocumentType {
        PHOTO, SIGNATURE, EDUCATIONAL_CERTIFICATE,
        IDENTITY_PROOF, AGE_PROOF, CASTE_CERTIFICATE,
        DISABILITY_CERTIFICATE, RESUME, OTHER
    }

    public Document() {}

    public Long getId() { return id; }
    public Application getApplication() { return application; }
    public User getUser() { return user; }
    public DocumentType getDocumentType() { return documentType; }
    public String getFileName() { return fileName; }
    public String getFilePath() { return filePath; }
    public String getContentType() { return contentType; }
    public Long getFileSize() { return fileSize; }
    public Boolean getIsVerified() { return isVerified; }
    public LocalDateTime getUploadedAt() { return uploadedAt; }

    public void setId(Long id) { this.id = id; }
    public void setApplication(Application application) { this.application = application; }
    public void setUser(User user) { this.user = user; }
    public void setDocumentType(DocumentType documentType) { this.documentType = documentType; }
    public void setFileName(String fileName) { this.fileName = fileName; }
    public void setFilePath(String filePath) { this.filePath = filePath; }
    public void setContentType(String contentType) { this.contentType = contentType; }
    public void setFileSize(Long fileSize) { this.fileSize = fileSize; }
    public void setIsVerified(Boolean isVerified) { this.isVerified = isVerified; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Document d = new Document();
        public Builder application(Application v) { d.application = v; return this; }
        public Builder user(User v) { d.user = v; return this; }
        public Builder documentType(DocumentType v) { d.documentType = v; return this; }
        public Builder fileName(String v) { d.fileName = v; return this; }
        public Builder filePath(String v) { d.filePath = v; return this; }
        public Builder contentType(String v) { d.contentType = v; return this; }
        public Builder fileSize(Long v) { d.fileSize = v; return this; }
        public Document build() { return d; }
    }
}
