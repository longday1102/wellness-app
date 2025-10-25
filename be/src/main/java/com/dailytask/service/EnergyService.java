package com.dailytask.service;

import com.dailytask.dto.request.CreateEnergyAssessmentRequest;
import com.dailytask.dto.request.UpdateEnergyAssessmentRequest;
import com.dailytask.dto.response.EnergyAssessmentResponse;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface EnergyService {
    
    List<EnergyAssessmentResponse> getAllEnergyAssessments();
    
    Optional<EnergyAssessmentResponse> getEnergyAssessmentById(Long id);
    
    EnergyAssessmentResponse createEnergyAssessment(CreateEnergyAssessmentRequest request, Long userId);
    
    Optional<EnergyAssessmentResponse> updateEnergyAssessment(Long id, UpdateEnergyAssessmentRequest request);
    
    boolean deleteEnergyAssessment(Long id);
    
    List<EnergyAssessmentResponse> getEnergyAssessmentsByUserId(Long userId);
    
    Optional<EnergyAssessmentResponse> getEnergyAssessmentByUserIdAndDate(Long userId, LocalDate date);
    
    List<EnergyAssessmentResponse> getEnergyAssessmentsByDateRange(Long userId, LocalDate startDate, LocalDate endDate);
    
    Double getAverageEnergyLevel(Long userId, LocalDate startDate, LocalDate endDate);
} 