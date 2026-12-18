package com.govexam.service;

import com.govexam.exception.FileStorageException;
import jakarta.annotation.PostConstruct;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.Arrays;
import java.util.List;
import java.util.UUID;

@Service
public class FileStorageService {

    private static final Logger log = LoggerFactory.getLogger(FileStorageService.class);

    @Value("${app.upload.dir}")
    private String uploadDir;

    @Value("${app.allowed-file-types}")
    private String allowedFileTypes;

    private Path fileStoragePath;

    private static final long MAX_FILE_SIZE = 10 * 1024 * 1024;

    @PostConstruct
    public void init() {
        fileStoragePath = Paths.get(uploadDir).toAbsolutePath().normalize();
        try {
            Files.createDirectories(fileStoragePath);
            Files.createDirectories(fileStoragePath.resolve("photos"));
            Files.createDirectories(fileStoragePath.resolve("signatures"));
            Files.createDirectories(fileStoragePath.resolve("documents"));
            Files.createDirectories(fileStoragePath.resolve("profiles"));
        } catch (IOException e) {
            throw new FileStorageException("Could not create upload directory: " + e.getMessage());
        }
    }

    public String storeFile(MultipartFile file, String subDir) {
        validateFile(file);
        String originalFileName = StringUtils.cleanPath(file.getOriginalFilename());
        String fileExtension = getFileExtension(originalFileName);
        String newFileName = UUID.randomUUID() + "." + fileExtension;
        try {
            Path targetDir = fileStoragePath.resolve(subDir);
            Files.createDirectories(targetDir);
            Path targetLocation = targetDir.resolve(newFileName);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);
            return subDir + "/" + newFileName;
        } catch (IOException e) {
            throw new FileStorageException("Could not store file " + originalFileName + ": " + e.getMessage(), e);
        }
    }

    public byte[] loadFile(String filePath) {
        try {
            Path path = fileStoragePath.resolve(filePath).normalize();
            return Files.readAllBytes(path);
        } catch (IOException e) {
            throw new FileStorageException("Could not read file: " + filePath, e);
        }
    }

    public void deleteFile(String filePath) {
        try {
            Path path = fileStoragePath.resolve(filePath).normalize();
            Files.deleteIfExists(path);
        } catch (IOException e) {
            log.error("Could not delete file: {}", filePath);
        }
    }

    private void validateFile(MultipartFile file) {
        if (file.isEmpty()) throw new FileStorageException("Cannot store empty file");
        if (file.getSize() > MAX_FILE_SIZE) throw new FileStorageException("File size exceeds maximum limit of 10MB");
        String extension = getFileExtension(file.getOriginalFilename()).toLowerCase();
        List<String> allowed = Arrays.asList(allowedFileTypes.split(","));
        if (!allowed.contains(extension)) throw new FileStorageException("File type not allowed. Allowed: " + allowedFileTypes);
    }

    private String getFileExtension(String fileName) {
        if (fileName == null || !fileName.contains(".")) return "";
        return fileName.substring(fileName.lastIndexOf('.') + 1);
    }
}