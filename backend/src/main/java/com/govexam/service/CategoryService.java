
package com.govexam.service;

import com.govexam.dto.request.CategoryRequest;
import com.govexam.dto.response.CategoryResponse;
import com.govexam.entity.Category;
import com.govexam.exception.DuplicateResourceException;
import com.govexam.exception.ResourceNotFoundException;
import com.govexam.repository.CategoryRepository;
import com.govexam.repository.ExamRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final ExamRepository examRepository;

    @Autowired
    public CategoryService(
            CategoryRepository categoryRepository,
            ExamRepository examRepository) {
        this.categoryRepository = categoryRepository;
        this.examRepository = examRepository;
    }

    // Get only active categories for public users
    @Transactional(readOnly = true)
    public List<CategoryResponse> getAllActiveCategories() {
        return categoryRepository.findByIsActiveTrue()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Get only active categories for Admin
    @Transactional(readOnly = true)
    public List<CategoryResponse> getAllCategories() {
        return categoryRepository.findByIsActiveTrue()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    // Create category
    @Transactional
    public CategoryResponse createCategory(CategoryRequest request) {

        if (categoryRepository.existsByName(request.getName())) {
            throw new DuplicateResourceException(
                    "Category already exists: " + request.getName()
            );
        }

        Category category = Category.builder()
                .name(request.getName())
                .description(request.getDescription())
                .iconUrl(request.getIconUrl())
                .build();

        return mapToResponse(categoryRepository.save(category));
    }

    // Update category
    @Transactional
    public CategoryResponse updateCategory(Long id, CategoryRequest request) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category", id));

        category.setName(request.getName());
        category.setDescription(request.getDescription());
        category.setIconUrl(request.getIconUrl());

        return mapToResponse(categoryRepository.save(category));
    }

    // Soft delete category
    @Transactional
    public void deleteCategory(Long id) {

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category", id));

        category.setIsActive(false);
        categoryRepository.save(category);
    }

    // Convert Category entity to response
    private CategoryResponse mapToResponse(Category category) {

        long examCount = examRepository
                .countByCategory_IdAndIsActiveTrue(category.getId());

        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .description(category.getDescription())
                .iconUrl(category.getIconUrl())
                .isActive(category.getIsActive())
                .examCount(examCount)
                .build();
    }
}
