package com.govexam.dto.response;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class UserResponse {
    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private String gender;
    private LocalDate dateOfBirth;
    private String address;
    private String city;
    private String state;
    private String pincode;
    private String profilePicture;
    private Boolean isEnabled;
    private List<String> roles;
    private LocalDateTime createdAt;

    public UserResponse() {}

    public Long getId() { return id; }
    public String getFullName() { return fullName; }
    public String getEmail() { return email; }
    public String getPhone() { return phone; }
    public String getGender() { return gender; }
    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public String getAddress() { return address; }
    public String getCity() { return city; }
    public String getState() { return state; }
    public String getPincode() { return pincode; }
    public String getProfilePicture() { return profilePicture; }
    public Boolean getIsEnabled() { return isEnabled; }
    public List<String> getRoles() { return roles; }
    public LocalDateTime getCreatedAt() { return createdAt; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final UserResponse r = new UserResponse();
        public Builder id(Long v) { r.id = v; return this; }
        public Builder fullName(String v) { r.fullName = v; return this; }
        public Builder email(String v) { r.email = v; return this; }
        public Builder phone(String v) { r.phone = v; return this; }
        public Builder gender(String v) { r.gender = v; return this; }
        public Builder dateOfBirth(LocalDate v) { r.dateOfBirth = v; return this; }
        public Builder address(String v) { r.address = v; return this; }
        public Builder city(String v) { r.city = v; return this; }
        public Builder state(String v) { r.state = v; return this; }
        public Builder pincode(String v) { r.pincode = v; return this; }
        public Builder profilePicture(String v) { r.profilePicture = v; return this; }
        public Builder isEnabled(Boolean v) { r.isEnabled = v; return this; }
        public Builder roles(List<String> v) { r.roles = v; return this; }
        public Builder createdAt(LocalDateTime v) { r.createdAt = v; return this; }
        public UserResponse build() { return r; }
    }
}