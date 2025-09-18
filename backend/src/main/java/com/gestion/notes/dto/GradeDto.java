package com.gestion.notes.dto;

import com.gestion.notes.entity.Grade;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;

public class GradeDto {
    private Long id;

    @NotNull
    @DecimalMin(value = "0.0", message = "La note doit être supérieure ou égale à 0")
    @DecimalMax(value = "20.0", message = "La note doit être inférieure ou égale à 20")
    private Double value;

    @NotNull
    private Long studentId;
    private String studentName;

    @NotNull
    private Long subjectId;
    private String subjectName;
    private Double subjectCoefficient;

    @NotNull
    private Long semesterId;
    private String semesterName;

    private Grade.GradeType type;
    private String comment;

    // Constructeurs
    public GradeDto() {}

    public GradeDto(Double value, Long studentId, Long subjectId, Long semesterId, Grade.GradeType type) {
        this.value = value;
        this.studentId = studentId;
        this.subjectId = subjectId;
        this.semesterId = semesterId;
        this.type = type;
    }

    // Getters et Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Double getValue() { return value; }
    public void setValue(Double value) { this.value = value; }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public Long getSubjectId() { return subjectId; }
    public void setSubjectId(Long subjectId) { this.subjectId = subjectId; }

    public String getSubjectName() { return subjectName; }
    public void setSubjectName(String subjectName) { this.subjectName = subjectName; }

    public Double getSubjectCoefficient() { return subjectCoefficient; }
    public void setSubjectCoefficient(Double subjectCoefficient) { this.subjectCoefficient = subjectCoefficient; }

    public Long getSemesterId() { return semesterId; }
    public void setSemesterId(Long semesterId) { this.semesterId = semesterId; }

    public String getSemesterName() { return semesterName; }
    public void setSemesterName(String semesterName) { this.semesterName = semesterName; }

    public Grade.GradeType getType() { return type; }
    public void setType(Grade.GradeType type) { this.type = type; }

    public String getComment() { return comment; }
    public void setComment(String comment) { this.comment = comment; }
}