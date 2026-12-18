package com.govexam.dto.response;

import com.govexam.entity.Document;
import java.time.LocalDateTime;

public class DocumentResponse {
    private Long id;
    private Document.DocumentType documentType;
    private String fileName;
    private String contentType;
    private Long fileSize;
    private Boolean isVerified;
    private LocalDateTime uploadedAt;

    public DocumentResponse() {}

    public Long getId() { return id; }
    public Document.DocumentType getDocumentType() { return documentType; }
    public String getFileName() { return fileName; }
    public String getContentType() { return contentType; }
    public Long getFileSize() { return fileSize; }
    public Boolean getIsVerified() { return isVerified; }
    public LocalDateTime getUploadedAt() { return uploadedAt; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final DocumentResponse r = new DocumentResponse();
        public Builder id(Long v) { r.id = v; return this; }
        public Builder documentType(Document.DocumentType v) { r.documentType = v; return this; }
        public Builder fileName(String v) { r.fileName = v; return this; }
        public Builder contentType(String v) { r.contentType = v; return this; }
        public Builder fileSize(Long v) { r.fileSize = v; return this; }
        public Builder isVerified(Boolean v) { r.isVerified = v; return this; }
        public Builder uploadedAt(LocalDateTime v) { r.uploadedAt = v; return this; }
        public DocumentResponse build() { return r; }
    }
}