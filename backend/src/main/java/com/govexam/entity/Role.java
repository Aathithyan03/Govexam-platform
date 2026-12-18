package com.govexam.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "roles")
public class Role {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, unique = true, length = 30)
    private RoleName name;

    @Column(length = 200)
    private String description;

    public enum RoleName {
        ROLE_CANDIDATE,
        ROLE_ADMIN
    }

    public Role() {}

    public Long getId() { return id; }
    public RoleName getName() { return name; }
    public String getDescription() { return description; }

    public void setId(Long id) { this.id = id; }
    public void setName(RoleName name) { this.name = name; }
    public void setDescription(String description) { this.description = description; }

    public static Builder builder() { return new Builder(); }

    public static class Builder {
        private final Role r = new Role();
        public Builder name(RoleName v) { r.name = v; return this; }
        public Builder description(String v) { r.description = v; return this; }
        public Role build() { return r; }
    }
}