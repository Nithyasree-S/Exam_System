package com.example.examsystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

import com.example.examsystem.model.Exam;
import com.example.examsystem.service.ExamService;

@RestController
@RequestMapping("/exams")
public class ExamController {

    @Autowired
    private ExamService service;

    @PostMapping
    public Exam addExam(@Valid @RequestBody Exam exam) {
        return service.saveExam(exam);
    }

    @PutMapping("/{id}")
    public Exam update(@PathVariable Long id, @Valid @RequestBody Exam exam) {
        return service.updateExam(id, exam);
    }

    /**
     * Retrieve exams with optional filtering by subject or status.
     * Example: /exams?subject=Math&status=Scheduled
     */
    @GetMapping
    public List<Exam> getAll(
            @RequestParam(required = false) String subject,
            @RequestParam(required = false) String status) {
        if (subject != null && !subject.isEmpty() && status != null && !status.isEmpty()) {
            // both supplied: get by subject then filter status
            return service.getExamsBySubject(subject).stream()
                    .filter(e -> status.equalsIgnoreCase(e.getStatus()))
                    .toList();
        } else if (subject != null && !subject.isEmpty()) {
            return service.getExamsBySubject(subject);
        } else if (status != null && !status.isEmpty()) {
            return service.getExamsByStatus(status);
        }
        return service.getAllExams();
    }

    @GetMapping("/{id}")
    public Exam getById(@PathVariable Long id) {
        return service.getAllExams().stream()
                .filter(e -> e.getExamId().equals(id))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Exam not found"));
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteExam(id);
    }
}