package com.dailytask.service;

import com.dailytask.dto.request.CreateReflectionRequest;
import com.dailytask.dto.request.UpdateReflectionRequest;
import com.dailytask.dto.response.ReflectionResponse;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface ReflectionService {
    
    List<ReflectionResponse> getAllReflections();
    
    Optional<ReflectionResponse> getReflectionById(Long id);
    
    ReflectionResponse createReflection(CreateReflectionRequest request, Long userId);
    
    Optional<ReflectionResponse> updateReflection(Long id, UpdateReflectionRequest request);
    
    boolean deleteReflection(Long id);
    
    List<ReflectionResponse> getReflectionsByUserId(Long userId);
    
    Optional<ReflectionResponse> getReflectionByUserIdAndDate(Long userId, LocalDate date);
    
    List<ReflectionResponse> getReflectionsByDateRange(Long userId, LocalDate startDate, LocalDate endDate);
} 