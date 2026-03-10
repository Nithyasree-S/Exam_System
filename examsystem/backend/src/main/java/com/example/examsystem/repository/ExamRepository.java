package com.example.examsystem.repository;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.examsystem.model.Exam;

public interface ExamRepository extends JpaRepository<Exam, Long> {
    // find exams whose subject name contains the given string (case‑insensitive)
    List<Exam> findBySubjectNameContainingIgnoreCase(String subject);

    // find exams by exact status
    List<Exam> findByStatus(String status);
}
