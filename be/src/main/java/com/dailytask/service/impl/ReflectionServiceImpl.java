package com.dailytask.service.impl;

import com.dailytask.dto.request.CreateReflectionRequest;
import com.dailytask.dto.request.UpdateReflectionRequest;
import com.dailytask.dto.response.ReflectionResponse;
import com.dailytask.entity.Reflection;
import com.dailytask.entity.User;
import com.dailytask.exception.ResourceNotFoundException;
import com.dailytask.mapper.ReflectionMapper;
import com.dailytask.repository.ReflectionRepository;
import com.dailytask.repository.UserRepository;
import com.dailytask.service.ReflectionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class ReflectionServiceImpl implements ReflectionService {

    @Autowired
    private ReflectionRepository reflectionRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ReflectionMapper reflectionMapper;

    @Override
    @Transactional(readOnly = true)
    public List<ReflectionResponse> getAllReflections() {
        return reflectionMapper.toResponseList(reflectionRepository.findAll());
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<ReflectionResponse> getReflectionById(Long id) {
        return reflectionRepository.findById(id).map(reflectionMapper::toResponse);
    }

    @Override
    @Transactional
    public ReflectionResponse createReflection(CreateReflectionRequest request, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Reflection reflection = reflectionRepository.findByUserAndDate(user, request.date())
                .orElseGet(() -> {
                    Reflection newReflection = reflectionMapper.toEntity(request);
                    newReflection.setUser(user);
                    return newReflection;
                });
        
        reflection.setEnergyRating(request.energyRating());
        reflection.setReflectionText(request.reflectionText());

        Reflection savedReflection = reflectionRepository.save(reflection);
        return reflectionMapper.toResponse(savedReflection);
    }

    @Override
    @Transactional
    public Optional<ReflectionResponse> updateReflection(Long id, UpdateReflectionRequest request) {
        return reflectionRepository.findById(id)
                .map(reflection -> {
                    reflectionMapper.updateEntity(request, reflection);
                    Reflection updatedReflection = reflectionRepository.save(reflection);
                    return reflectionMapper.toResponse(updatedReflection);
                });
    }

    @Override
    @Transactional
    public boolean deleteReflection(Long id) {
        if (!reflectionRepository.existsById(id)) {
            return false;
        }
        reflectionRepository.deleteById(id);
        return true;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReflectionResponse> getReflectionsByUserId(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return reflectionMapper.toResponseList(reflectionRepository.findByUserOrderByDateDesc(user));
    }

    @Override
    @Transactional(readOnly = true)
    public Optional<ReflectionResponse> getReflectionByUserIdAndDate(Long userId, LocalDate date) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return reflectionRepository.findByUserAndDate(user, date).map(reflectionMapper::toResponse);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ReflectionResponse> getReflectionsByDateRange(Long userId, LocalDate startDate, LocalDate endDate) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return reflectionMapper.toResponseList(reflectionRepository.findByUserAndDateBetween(user, startDate, endDate));
    }
}