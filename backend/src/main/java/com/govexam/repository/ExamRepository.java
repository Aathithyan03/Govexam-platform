package com.govexam.repository;

import com.govexam.entity.Exam;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ExamRepository extends JpaRepository<Exam, Long> {

    Page<Exam> findByIsActiveTrue(Pageable pageable);

    Page<Exam> findByCategoryIdAndIsActiveTrue(Long categoryId, Pageable pageable);

    Page<Exam> findByStatusAndIsActiveTrue(Exam.ExamStatus status, Pageable pageable);

    @Query("SELECT e FROM Exam e WHERE e.isActive = true AND " +
           "(LOWER(e.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.organizingBody) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(e.postName) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<Exam> searchExams(@Param("keyword") String keyword, Pageable pageable);

    @Query("SELECT e FROM Exam e WHERE e.isActive = true AND " +
           "(:keyword IS NULL OR LOWER(e.title) LIKE LOWER(CONCAT('%', :keyword, '%'))) AND " +
           "(:categoryId IS NULL OR e.category.id = :categoryId) AND " +
           "(:status IS NULL OR e.status = :status)")
    Page<Exam> searchAndFilter(
        @Param("keyword") String keyword,
        @Param("categoryId") Long categoryId,
        @Param("status") Exam.ExamStatus status,
        Pageable pageable
    );

    List<Exam> findByIsFeaturedTrueAndIsActiveTrueOrderByCreatedAtDesc();

    List<Exam> findByApplicationEndDateBeforeAndStatus(LocalDate date, Exam.ExamStatus status);

    @Query("SELECT COUNT(e) FROM Exam e WHERE e.status = :status")
    long countByStatus(@Param("status") Exam.ExamStatus status);

    long countByCategory_IdAndIsActiveTrue(Long categoryId);

    @Query("SELECT e FROM Exam e JOIN e.savedByUsers u WHERE u.id = :userId")
    Page<Exam> findSavedExamsByUserId(@Param("userId") Long userId, Pageable pageable);
}
