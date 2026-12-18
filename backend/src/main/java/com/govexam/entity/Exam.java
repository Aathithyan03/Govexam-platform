package com.govexam.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Table(name = "exams")
@EntityListeners(AuditingEntityListener.class)
public class Exam {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String title;

    @Column(nullable = false, length = 500)
    private String shortDescription;

    @Column(columnDefinition = "TEXT")
    private String fullDescription;

    @Column(length = 200)
    private String organizingBody;

    @Column(length = 100)
    private String postName;

    private Integer totalVacancies;

    @Column(length = 50)
    private String educationQualification;

    private Integer minAge;
    private Integer maxAge;

    @Column(length = 100)
    private String salaryRange;

    @Column(length = 200)
    private String officialWebsite;

    private LocalDate notificationDate;
    private LocalDate applicationStartDate;
    private LocalDate applicationEndDate;
    private LocalDate examDate;
    private LocalDate resultDate;

    @Column(length = 50)
    private String applicationFee;

    @Column(length = 50)
    private String examMode;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ExamStatus status = ExamStatus.UPCOMING;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "created_by")
    private User createdBy;

    private Boolean isFeatured = false;
    private Boolean isActive = true;

    @OneToMany(mappedBy = "exam", cascade = CascadeType.ALL)
    private List<Application> applications;

    @ManyToMany
    @JoinTable(name = "saved_exams",
        joinColumns = @JoinColumn(name = "exam_id"),
        inverseJoinColumns = @JoinColumn(name = "user_id"))
    private Set<User> savedByUsers = new HashSet<>();

    @CreatedDate
    @Column(updatable = false)
    private LocalDateTime createdAt;

    @LastModifiedDate
    private LocalDateTime updatedAt;

    public enum ExamStatus {
        UPCOMING, OPEN, CLOSED, RESULT_DECLARED, CANCELLED
    }

    public Exam() {}

    public Long getId() { return id; }
    public String getTitle() { return title; }
    public String getShortDescription() { return shortDescription; }
    public String getFullDescription() { return fullDescription; }
    public String getOrganizingBody() { return organizingBody; }
    public String getPostName() { return postName; }
    public Integer getTotalVacancies() { return totalVacancies; }
    public String getEducationQualification() { return educationQualification; }
    public Integer getMinAge() { return minAge; }
    public Integer getMaxAge() { return maxAge; }
    public String getSalaryRange() { return salaryRange; }
    public String getOfficialWebsite() { return officialWebsite; }
    public LocalDate getNotificationDate() { return notificationDate; }
    public LocalDate getApplicationStartDate() { return applicationStartDate; }
    public LocalDate getApplicationEndDate() { return applicationEndDate; }
    public LocalDate getExamDate() { return examDate; }
    public LocalDate getResultDate() { return resultDate; }
    public String getApplicationFee() { return applicationFee; }
    public String getExamMode() { return examMode; }
    public ExamStatus getStatus() { return status; }
    public Category getCategory() { return category; }
    public User getCreatedBy() { return createdBy; }
    public Boolean getIsFeatured() { return isFeatured; }
    public Boolean getIsActive() { return isActive; }
    public List<Application> getApplications() { return applications; }
    public Set<User> getSavedByUsers() { return savedByUsers; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    public void setId(Long id) { this.id = id; }
    public void setTitle(String title) { this.title = title; }
    public void setShortDescription(String shortDescription) { this.shortDescription = shortDescription; }
    public void setFullDescription(String fullDescription) { this.fullDescription = fullDescription; }
    public void setOrganizingBody(String organizingBody) { this.organizingBody = organizingBody; }
    public void setPostName(String postName) { this.postName = postName; }
    public void setTotalVacancies(Integer totalVacancies) { this.totalVacancies = totalVacancies; }
    public void setEducationQualification(String educationQualification) { this.educationQualification = educationQualification; }
    public void setMinAge(Integer minAge) { this.minAge = minAge; }
    public void setMaxAge(Integer maxAge) { this.maxAge = maxAge; }
    public void setSalaryRange(String salaryRange) { this.salaryRange = salaryRange; }
    public void setOfficialWebsite(String officialWebsite) { this.officialWebsite = officialWebsite; }
    public void setNotificationDate(LocalDate notificationDate) { this.notificationDate = notificationDate; }
    public void setApplicationStartDate(LocalDate applicationStartDate) { this.applicationStartDate = applicationStartDate; }
    public void setApplicationEndDate(LocalDate applicationEndDate) { this.applicationEndDate = applicationEndDate; }
    public void setExamDate(LocalDate examDate) { this.examDate = examDate; }
    public void setResultDate(LocalDate resultDate) { this.resultDate = resultDate; }
    public void setApplicationFee(String applicationFee) { this.applicationFee = applicationFee; }
    public void setExamMode(String examMode) { this.examMode = examMode; }
    public void setStatus(ExamStatus status) { this.status = status; }
    public void setCategory(Category category) { this.category = category; }
    public void setCreatedBy(User createdBy) { this.createdBy = createdBy; }
    public void setIsFeatured(Boolean isFeatured) { this.isFeatured = isFeatured; }
    public void setIsActive(Boolean isActive) { this.isActive = isActive; }
    public void setSavedByUsers(Set<User> savedByUsers) { this.savedByUsers = savedByUsers; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Exam e = new Exam();
        public Builder title(String v) { e.title = v; return this; }
        public Builder shortDescription(String v) { e.shortDescription = v; return this; }
        public Builder fullDescription(String v) { e.fullDescription = v; return this; }
        public Builder organizingBody(String v) { e.organizingBody = v; return this; }
        public Builder postName(String v) { e.postName = v; return this; }
        public Builder totalVacancies(Integer v) { e.totalVacancies = v; return this; }
        public Builder educationQualification(String v) { e.educationQualification = v; return this; }
        public Builder minAge(Integer v) { e.minAge = v; return this; }
        public Builder maxAge(Integer v) { e.maxAge = v; return this; }
        public Builder salaryRange(String v) { e.salaryRange = v; return this; }
        public Builder officialWebsite(String v) { e.officialWebsite = v; return this; }
        public Builder notificationDate(LocalDate v) { e.notificationDate = v; return this; }
        public Builder applicationStartDate(LocalDate v) { e.applicationStartDate = v; return this; }
        public Builder applicationEndDate(LocalDate v) { e.applicationEndDate = v; return this; }
        public Builder examDate(LocalDate v) { e.examDate = v; return this; }
        public Builder resultDate(LocalDate v) { e.resultDate = v; return this; }
        public Builder applicationFee(String v) { e.applicationFee = v; return this; }
        public Builder examMode(String v) { e.examMode = v; return this; }
        public Builder status(ExamStatus v) { e.status = v; return this; }
        public Builder category(Category v) { e.category = v; return this; }
        public Builder createdBy(User v) { e.createdBy = v; return this; }
        public Builder isFeatured(Boolean v) { e.isFeatured = v; return this; }
        public Builder isActive(Boolean v) { e.isActive = v; return this; }
        public Exam build() { return e; }
    }
}
