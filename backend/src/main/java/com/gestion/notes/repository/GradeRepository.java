package com.gestion.notes.repository;

import com.gestion.notes.entity.Grade;
import com.gestion.notes.entity.Semester;
import com.gestion.notes.entity.Subject;
import com.gestion.notes.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface GradeRepository extends JpaRepository<Grade, Long> {
    
    List<Grade> findByStudent(User student);
    
    List<Grade> findByStudentAndSemester(User student, Semester semester);
    
    List<Grade> findByStudentAndSubject(User student, Subject subject);
    
    List<Grade> findBySubject(Subject subject);
    
    List<Grade> findBySubjectAndSemester(Subject subject, Semester semester);
    
    @Query("SELECT g FROM Grade g WHERE g.student.id = :studentId AND g.semester.id = :semesterId")
    List<Grade> findByStudentIdAndSemesterId(@Param("studentId") Long studentId, @Param("semesterId") Long semesterId);
    
    @Query("SELECT AVG(g.value) FROM Grade g WHERE g.student = :student AND g.semester = :semester")
    Double calculateAverageByStudentAndSemester(@Param("student") User student, @Param("semester") Semester semester);
    
    @Query("SELECT AVG(g.value) FROM Grade g WHERE g.student = :student AND g.subject = :subject")
    Double calculateAverageByStudentAndSubject(@Param("student") User student, @Param("subject") Subject subject);
    
    @Query("SELECT g FROM Grade g WHERE g.subject.teacher = :teacher")
    List<Grade> findByTeacher(@Param("teacher") User teacher);
}