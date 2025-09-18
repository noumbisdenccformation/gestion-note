package com.gestion.notes.repository;

import com.gestion.notes.entity.Subject;
import com.gestion.notes.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {
    
    Optional<Subject> findByCode(String code);
    
    List<Subject> findByTeacher(User teacher);
    
    List<Subject> findByNameContainingIgnoreCase(String name);
    
    boolean existsByCode(String code);
    
    boolean existsByName(String name);
    
    @Query("SELECT s FROM Subject s WHERE s.teacher.id = :teacherId")
    List<Subject> findByTeacherId(@Param("teacherId") Long teacherId);
}