package com.gestion.notes.service;

import com.gestion.notes.dto.GradeDto;
import com.gestion.notes.entity.Grade;
import com.gestion.notes.entity.Semester;
import com.gestion.notes.entity.Subject;
import com.gestion.notes.entity.User;
import com.gestion.notes.repository.GradeRepository;
import com.gestion.notes.repository.SemesterRepository;
import com.gestion.notes.repository.SubjectRepository;
import com.gestion.notes.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class GradeService {

    @Autowired
    private GradeRepository gradeRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SubjectRepository subjectRepository;

    @Autowired
    private SemesterRepository semesterRepository;

    public List<GradeDto> getGradesByStudent(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Étudiant non trouvé"));
        
        List<Grade> grades = gradeRepository.findByStudent(student);
        return grades.stream().map(this::convertToDto).collect(Collectors.toList());
    }

    public List<GradeDto> getGradesByStudentAndSemester(Long studentId, Long semesterId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Étudiant non trouvé"));
        Semester semester = semesterRepository.findById(semesterId)
                .orElseThrow(() -> new RuntimeException("Semestre non trouvé"));
        
        List<Grade> grades = gradeRepository.findByStudentAndSemester(student, semester);
        return grades.stream().map(this::convertToDto).collect(Collectors.toList());
    }

    public List<GradeDto> getGradesBySubject(Long subjectId) {
        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new RuntimeException("Matière non trouvée"));
        
        List<Grade> grades = gradeRepository.findBySubject(subject);
        return grades.stream().map(this::convertToDto).collect(Collectors.toList());
    }

    public List<GradeDto> getAllGrades() {
        List<Grade> grades = gradeRepository.findAll();
        return grades.stream().map(this::convertToDto).collect(Collectors.toList());
    }

    public GradeDto createGrade(GradeDto gradeDto) {
        Grade grade = convertToEntity(gradeDto);
        Grade savedGrade = gradeRepository.save(grade);
        return convertToDto(savedGrade);
    }

    public GradeDto updateGrade(Long id, GradeDto gradeDto) {
        Grade existingGrade = gradeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Note non trouvée"));
        
        existingGrade.setValue(gradeDto.getValue());
        existingGrade.setType(gradeDto.getType());
        existingGrade.setComment(gradeDto.getComment());
        
        Grade updatedGrade = gradeRepository.save(existingGrade);
        return convertToDto(updatedGrade);
    }

    public void deleteGrade(Long id) {
        if (!gradeRepository.existsById(id)) {
            throw new RuntimeException("Note non trouvée");
        }
        gradeRepository.deleteById(id);
    }

    public Double calculateAverageByStudentAndSemester(Long studentId, Long semesterId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Étudiant non trouvé"));
        Semester semester = semesterRepository.findById(semesterId)
                .orElseThrow(() -> new RuntimeException("Semestre non trouvé"));
        
        return gradeRepository.calculateAverageByStudentAndSemester(student, semester);
    }

    private GradeDto convertToDto(Grade grade) {
        GradeDto dto = new GradeDto();
        dto.setId(grade.getId());
        dto.setValue(grade.getValue());
        dto.setStudentId(grade.getStudent().getId());
        dto.setStudentName(grade.getStudent().getFirstName() + " " + grade.getStudent().getLastName());
        dto.setSubjectId(grade.getSubject().getId());
        dto.setSubjectName(grade.getSubject().getName());
        dto.setSubjectCoefficient(grade.getSubject().getCoefficient());
        dto.setSemesterId(grade.getSemester().getId());
        dto.setSemesterName(grade.getSemester().getName());
        dto.setType(grade.getType());
        dto.setComment(grade.getComment());
        return dto;
    }

    private Grade convertToEntity(GradeDto dto) {
        Grade grade = new Grade();
        grade.setValue(dto.getValue());
        grade.setType(dto.getType());
        grade.setComment(dto.getComment());
        
        User student = userRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new RuntimeException("Étudiant non trouvé"));
        grade.setStudent(student);
        
        Subject subject = subjectRepository.findById(dto.getSubjectId())
                .orElseThrow(() -> new RuntimeException("Matière non trouvée"));
        grade.setSubject(subject);
        
        Semester semester = semesterRepository.findById(dto.getSemesterId())
                .orElseThrow(() -> new RuntimeException("Semestre non trouvé"));
        grade.setSemester(semester);
        
        return grade;
    }
}