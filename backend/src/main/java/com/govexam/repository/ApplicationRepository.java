package com.govexam.repository;

import com.govexam.entity.Application;
import com.govexam.entity.Application.ApplicationStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    Page<Application> findByUserId(Long userId, Pageable pageable);

    Page<Application> findByExamId(Long examId, Pageable pageable);

    Optional<Application> findByUserIdAndExamId(Long userId, Long examId);

    boolean existsByUserIdAndExamId(Long userId, Long examId);

    Optional<Application> findByApplicationNumber(String applicationNumber);

    Page<Application> findByStatus(ApplicationStatus status, Pageable pageable);

    @Query("SELECT COUNT(a) FROM Application a WHERE a.status = :status")
    long countByStatus(@Param("status") ApplicationStatus status);

    @Query("SELECT COUNT(a) FROM Application a")
    long countTotalApplications();

    @Query("SELECT a FROM Application a WHERE a.exam.id = :examId AND a.status = :status")
    List<Application> findByExamIdAndStatus(@Param("examId") Long examId, @Param("status") ApplicationStatus status);

    @Query("SELECT a.exam.category.name, COUNT(a) FROM Application a GROUP BY a.exam.category.name")
    List<Object[]> countApplicationsByCategory();
}
