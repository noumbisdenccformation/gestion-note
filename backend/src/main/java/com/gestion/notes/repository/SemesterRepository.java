package com.gestion.notes.repository;

import com.gestion.notes.entity.Semester;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SemesterRepository extends JpaRepository<Semester, Long> {
    
    List<Semester> findByAcademicYear(String academicYear);
    
    Optional<Semester> findByActiveTrue();
    
    List<Semester> findByOrderByStartDateDesc();
    
    @Query("SELECT s FROM Semester s WHERE s.academicYear = :year ORDER BY s.startDate")
    List<Semester> findByAcademicYearOrderByStartDate(String year);
    
    boolean existsByName(String name);
}