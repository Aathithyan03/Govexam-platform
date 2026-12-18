
package com.govexam.config;

import com.govexam.entity.Role;
import com.govexam.entity.User;
import com.govexam.repository.RoleRepository;
import com.govexam.repository.UserRepository;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Set;

@Component
public class DataInitializer implements CommandLineRunner {

    private static final Logger log =
            LoggerFactory.getLogger(DataInitializer.class);

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(
            RoleRepository roleRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {

        createRoleIfNotExists(
                Role.RoleName.ROLE_CANDIDATE,
                "Government exam candidate");

        createRoleIfNotExists(
                Role.RoleName.ROLE_ADMIN,
                "Platform administrator");

        createAdminIfNotExists();

        log.info("Roles and admin initialization completed.");
    }

    private void createRoleIfNotExists(
            Role.RoleName name, String description) {

        if (roleRepository.findByName(name).isEmpty()) {
            Role role = new Role();
            role.setName(name);
            role.setDescription(description);
            roleRepository.save(role);

            log.info("Created role: {}", name);
        }
    }

    private void createAdminIfNotExists() {

        String adminEmail = "admin@govexam.in";

        if (userRepository.existsByEmail(adminEmail)) {
            log.info("Admin account already exists. No changes made.");
            return;
        }

        Role adminRole = roleRepository
                .findByName(Role.RoleName.ROLE_ADMIN)
                .orElseThrow(() ->
                        new IllegalStateException("Admin role not found"));

        String initialPassword = System.getenv("GOVEXAM_ADMIN_PASSWORD");

        if (initialPassword == null || initialPassword.length() < 12) {
            throw new IllegalStateException(
                    "Set GOVEXAM_ADMIN_PASSWORD to a value of at least 12 characters.");
        }

        User admin = new User();
        admin.setFullName("Platform Admin");
        admin.setEmail(adminEmail);
        admin.setPassword(passwordEncoder.encode(initialPassword));
        admin.setIsEnabled(true);
        admin.setIsAccountNonLocked(true);
        admin.setRoles(Set.of(adminRole));

        userRepository.save(admin);

        log.info("Admin account created successfully: {}", adminEmail);
    }
}
