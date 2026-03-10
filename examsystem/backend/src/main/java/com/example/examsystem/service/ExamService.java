package com.example.examsystem.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.examsystem.model.Exam;
import com.example.examsystem.repository.ExamRepository;

@Service
public class ExamService {

    @Autowired
    private ExamRepository repo;

    public Exam saveExam(Exam exam) {
        return repo.save(exam);
    }

    public List<Exam> getAllExams() {
        return repo.findAll();
    }

    public List<Exam> getExamsBySubject(String subject) {
        return repo.findBySubjectNameContainingIgnoreCase(subject);
    }

    public List<Exam> getExamsByStatus(String status) {
        return repo.findByStatus(status);
    }

    public Exam updateExam(Long id, Exam exam) {
        // ensure the exam exists, then copy fields
        return repo.findById(id).map(e -> {
            e.setSubjectName(exam.getSubjectName());
            e.setExamDate(exam.getExamDate());
            e.setDuration(exam.getDuration());
            e.setMaxMarks(exam.getMaxMarks());
            e.setPassingMarks(exam.getPassingMarks());
            e.setStatus(exam.getStatus());
            return repo.save(e);
        }).orElseThrow(() -> new RuntimeException("Exam not found"));
    }

    public void deleteExam(Long id) {
        repo.deleteById(id);
    }
}