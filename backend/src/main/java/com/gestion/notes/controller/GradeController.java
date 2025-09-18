package com.gestion.notes.controller;

import com.gestion.notes.dto.GradeDto;
import com.gestion.notes.entity.Grade;
import com.gestion.notes.entity.User;
import com.gestion.notes.service.GradeService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api")
@Tag(name = "Grades", description = "API de gestion des notes")
public class GradeController {

    @Autowired
    private GradeService gradeService;

    @GetMapping("/student/grades")
    @PreAuthorize("hasRole('STUDENT')")
    @Operation(summary = "Obtenir les notes de l'étudiant connecté")
    public ResponseEntity<List<GradeDto>> getMyGrades(Authentication authentication) {
        User student = (User) authentication.getPrincipal();
        List<GradeDto> grades = gradeService.getGradesByStudent(student.getId());
        return ResponseEntity.ok(grades);
    }

    @GetMapping("/student/grades/semester/{semesterId}")
    @PreAuthorize("hasRole('STUDENT')")
    @Operation(summary = "Obtenir les notes de l'étudiant par semestre")
    public ResponseEntity<List<GradeDto>> getMyGradesBySemester(
            @PathVariable Long semesterId, Authentication authentication) {
        User student = (User) authentication.getPrincipal();
        List<GradeDto> grades = gradeService.getGradesByStudentAndSemester(student.getId(), semesterId);
        return ResponseEntity.ok(grades);
    }

    @PostMapping("/teacher/grades")
    @PreAuthorize("hasRole('TEACHER') or hasRole('ADMIN')")
    @Operation(summary = "Créer une nouvelle note")
    public ResponseEntity<GradeDto> createGrade(@Valid @RequestBody GradeDto gradeDto) {
        GradeDto createdGrade = gradeService.createGrade(gradeDto);
        return ResponseEntity.ok(createdGrade);
    }

    @PutMapping("/teacher/grades/{id}")
    @PreAuthorize("hasRole('TEACHER') or hasRole('ADMIN')")
    @Operation(summary = "Modifier une note")
    public ResponseEntity<GradeDto> updateGrade(@PathVariable Long id, @Valid @RequestBody GradeDto gradeDto) {
        GradeDto updatedGrade = gradeService.updateGrade(id, gradeDto);
        return ResponseEntity.ok(updatedGrade);
    }

    @DeleteMapping("/teacher/grades/{id}")
    @PreAuthorize("hasRole('TEACHER') or hasRole('ADMIN')")
    @Operation(summary = "Supprimer une note")
    public ResponseEntity<?> deleteGrade(@PathVariable Long id) {
        gradeService.deleteGrade(id);
        return ResponseEntity.ok().body("{\"message\": \"Note supprimée avec succès!\"}");
    }

    @GetMapping("/teacher/grades/subject/{subjectId}")
    @PreAuthorize("hasRole('TEACHER') or hasRole('ADMIN')")
    @Operation(summary = "Obtenir toutes les notes d'une matière")
    public ResponseEntity<List<GradeDto>> getGradesBySubject(@PathVariable Long subjectId) {
        List<GradeDto> grades = gradeService.getGradesBySubject(subjectId);
        return ResponseEntity.ok(grades);
    }

    @GetMapping("/admin/grades")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Obtenir toutes les notes")
    public ResponseEntity<List<GradeDto>> getAllGrades() {
        List<GradeDto> grades = gradeService.getAllGrades();
        return ResponseEntity.ok(grades);
    }
}