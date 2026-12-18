package com.govexam.dto.response;

public class CategoryResponse {

    private Long id;
    private String name;
    private String description;
    private String iconUrl;
    private Boolean isActive;
    private Long examCount;

    public CategoryResponse() {}

    // ---- Getters ----
    public Long getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public String getIconUrl() { return iconUrl; }
    public Boolean getIsActive() { return isActive; }
    public Long getExamCount() { return examCount; }

    // ---- Setters ----
    public void setId(Long id) { this.id = id; }
    public void setName(String name) { this.name = name; }
    public void setDescription(String description) { this.description = description; }
    public void setIconUrl(String iconUrl) { this.iconUrl = iconUrl; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    public void setExamCount(Long examCount) { this.examCount = examCount; }

    // ---- Builder ----
    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final CategoryResponse r = new CategoryResponse();
        public Builder id(Long v) { r.id = v; return this; }
        public Builder name(String v) { r.name = v; return this; }
        public Builder description(String v) { r.description = v; return this; }
        public Builder iconUrl(String v) { r.iconUrl = v; return this; }
        public Builder isActive(Boolean v) { r.isActive = v; return this; }
        public Builder examCount(Long v) { r.examCount = v; return this; }
        public CategoryResponse build() { return r; }
    }
}
