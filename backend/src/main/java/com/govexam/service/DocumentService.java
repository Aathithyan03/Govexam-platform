package com.govexam.service;

import com.govexam.dto.response.DocumentResponse;
import com.govexam.entity.Application;
import com.govexam.entity.Document;
import com.govexam.entity.User;
import com.govexam.exception.BadRequestException;
import com.govexam.exception.ResourceNotFoundException;
import com.govexam.repository.ApplicationRepository;
import com.govexam.repository.DocumentRepository;
import com.govexam.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class DocumentService {

    private final DocumentRepository documentRepository;
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;
    private final FileStorageService fileStorageService;

    @Autowired
    public DocumentService(DocumentRepository documentRepository, UserRepository userRepository,
                            ApplicationRepository applicationRepository, FileStorageService fileStorageService) {
        this.documentRepository = documentRepository;
        this.userRepository = userRepository;
        this.applicationRepository = applicationRepository;
        this.fileStorageService = fileStorageService;
    }

    @Transactional
    public DocumentResponse uploadDocument(Long userId, Long applicationId,
                                           Document.DocumentType documentType, MultipartFile file) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", userId));
        Application application = null;
        if (applicationId != null) {
            application = applicationRepository.findById(applicationId)
                    .orElseThrow(() -> new ResourceNotFoundException("Application", applicationId));
            if (!application.getUser().getId().equals(userId)) {
                throw new BadRequestException("Access denied");
            }
        }
        String subDir = switch (documentType) {
            case PHOTO -> "photos";
            case SIGNATURE -> "signatures";
            default -> "documents";
        };
        String filePath = fileStorageService.storeFile(file, subDir);
        Document document = Document.builder()
                .user(user).application(application).documentType(documentType)
                .fileName(file.getOriginalFilename()).filePath(filePath)
                .contentType(file.getContentType()).fileSize(file.getSize()).build();
        return mapToResponse(documentRepository.save(document));
    }

    public List<DocumentResponse> getDocumentsByApplication(Long applicationId) {
        return documentRepository.findByApplicationId(applicationId)
                .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    public List<DocumentResponse> getMyDocuments(Long userId) {
        return documentRepository.findByUserId(userId)
                .stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Transactional
    public void deleteDocument(Long id, Long userId) {
        Document document = documentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Document", id));
        if (!document.getUser().getId().equals(userId)) throw new BadRequestException("Access denied");
        fileStorageService.deleteFile(document.getFilePath());
        documentRepository.delete(document);
    }

    private DocumentResponse mapToResponse(Document d) {
        return DocumentResponse.builder().id(d.getId()).documentType(d.getDocumentType())
                .fileName(d.getFileName()).contentType(d.getContentType())
                .fileSize(d.getFileSize()).isVerified(d.getIsVerified())
                .uploadedAt(d.getUploadedAt()).build();
    }
}