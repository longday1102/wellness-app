package com.dailytask.service.impl;

import com.dailytask.dto.request.CreateEnergyAssessmentRequest;
import com.dailytask.dto.request.UpdateEnergyAssessmentRequest;
import com.dailytask.dto.response.EnergyAssessmentResponse;
import com.dailytask.entity.EnergyAssessment;
import com.dailytask.entity.User;
import com.dailytask.exception.ResourceNotFoundException;
import com.dailytask.mapper.EnergyAssessmentMapper;
import com.dailytask.repository.EnergyAssessmentRepository;
import com.dailytask.repository.UserRepository;
import com.dailytask.service.EnergyService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class EnergyServiceImpl implements EnergyService {

    @Autowired
    private EnergyAssessmentRepository energyAssessmentRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private EnergyAssessmentMapper energyAssessmentMapper;

    @Override
    @Transactional(readOnly = true)
    public List<EnergyAssessmentResponse> getAllEnergyAssessments() {
        return energyAssessmentMapper.toResponseList(energyAssessmentRepository.findAll());
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<EnergyAssessmentResponse> getEnergyAssessmentById(Long id) {
        return energyAssessmentRepository.findById(id).map(energyAssessmentMapper::toResponse);
    }

    @Override
    @Transactional
    public EnergyAssessmentResponse createEnergyAssessment(CreateEnergyAssessmentRequest request, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        
        EnergyAssessment assessment = energyAssessmentRepository.findByUserAndDate(user, request.date())
                .orElseGet(() -> {
                    EnergyAssessment newAssessment = energyAssessmentMapper.toEntity(request);
                    newAssessment.setUser(user);
                    return newAssessment;
                });
        
        assessment.setEnergyLevel(request.energyLevel());

        EnergyAssessment savedAssessment = energyAssessmentRepository.save(assessment);
        return energyAssessmentMapper.toResponse(savedAssessment);
    }

    @Override
    @Transactional
    public Optional<EnergyAssessmentResponse> updateEnergyAssessment(Long id, UpdateEnergyAssessmentRequest request) {
        return energyAssessmentRepository.findById(id)
                .map(assessment -> {
                    energyAssessmentMapper.updateEntity(request, assessment);
                    EnergyAssessment updatedAssessment = energyAssessmentRepository.save(assessment);
                    return energyAssessmentMapper.toResponse(updatedAssessment);
                });
    }

    @Override
    @Transactional
    public boolean deleteEnergyAssessment(Long id) {
        if (!energyAssessmentRepository.existsById(id)) {
            return false;
        }
        energyAssessmentRepository.deleteById(id);
        return true;
    }

    @Override
    @Transactional(readOnly = true)
    public List<EnergyAssessmentResponse> getEnergyAssessmentsByUserId(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return energyAssessmentMapper.toResponseList(energyAssessmentRepository.findByUserOrderByDateDesc(user));
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<EnergyAssessmentResponse> getEnergyAssessmentByUserIdAndDate(Long userId, LocalDate date) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return energyAssessmentRepository.findByUserAndDate(user, date).map(energyAssessmentMapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public List<EnergyAssessmentResponse> getEnergyAssessmentsByDateRange(Long userId, LocalDate startDate, LocalDate endDate) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return energyAssessmentMapper.toResponseList(energyAssessmentRepository.findByUserAndDateBetween(user, startDate, endDate));
    }

    @Override
    @Transactional(readOnly = true)
    public Double getAverageEnergyLevel(Long userId, LocalDate startDate, LocalDate endDate) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return energyAssessmentRepository.findAverageEnergyLevelByUserAndDateBetween(user, startDate, endDate)
                .orElse(0.0);
    }
}