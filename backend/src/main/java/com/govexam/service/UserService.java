package com.govexam.service;

import com.govexam.dto.request.UpdateProfileRequest;
import com.govexam.dto.response.UserResponse;
import com.govexam.entity.User;
import com.govexam.exception.ResourceNotFoundException;
import com.govexam.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final FileStorageService fileStorageService;

    @Autowired
    public UserService(UserRepository userRepository, FileStorageService fileStorageService) {
        this.userRepository = userRepository;
        this.fileStorageService = fileStorageService;
    }

    public UserResponse getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", id));
        return mapToResponse(user);
    }

    public UserResponse getUserByEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
        return mapToResponse(user);
    }

    @Transactional
    public UserResponse updateProfile(Long userId, UpdateProfileRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));
        user.setFullName(request.getFullName()); user.setPhone(request.getPhone());
        user.setGender(request.getGender()); user.setDateOfBirth(request.getDateOfBirth());
        user.setAddress(request.getAddress()); user.setCity(request.getCity());
        user.setState(request.getState()); user.setPincode(request.getPincode());
        return mapToResponse(userRepository.save(user));
    }

    @Transactional
    public UserResponse uploadProfilePicture(Long userId, MultipartFile file) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));
        if (user.getProfilePicture() != null) fileStorageService.deleteFile(user.getProfilePicture());
        String path = fileStorageService.storeFile(file, "profiles");
        user.setProfilePicture(path);
        return mapToResponse(userRepository.save(user));
    }

    public Page<UserResponse> getAllUsers(Pageable pageable) {
        return userRepository.findAll(pageable).map(this::mapToResponse);
    }

    @Transactional
    public void toggleUserStatus(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));
        user.setIsAccountNonLocked(!user.getIsAccountNonLocked());
        userRepository.save(user);
    }

    public UserResponse mapToResponse(User user) {
        return UserResponse.builder()
                .id(user.getId()).fullName(user.getFullName()).email(user.getEmail())
                .phone(user.getPhone()).gender(user.getGender()).dateOfBirth(user.getDateOfBirth())
                .address(user.getAddress()).city(user.getCity()).state(user.getState())
                .pincode(user.getPincode()).profilePicture(user.getProfilePicture())
                .isEnabled(user.getIsEnabled())
                .roles(user.getRoles().stream().map(r -> r.getName().name()).collect(Collectors.toList()))
                .createdAt(user.getCreatedAt()).build();
    }
}