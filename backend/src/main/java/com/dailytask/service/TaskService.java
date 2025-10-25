package com.dailytask.service;

import com.dailytask.dto.request.CreateTaskRequest;
import com.dailytask.dto.request.UpdateTaskRequest;
import com.dailytask.dto.response.TaskResponse;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TaskService {
    
    List<TaskResponse> getAllTasks();
    
    Optional<TaskResponse> getTaskById(Long id);
    
    TaskResponse createTask(CreateTaskRequest request, Long userId);
    
    Optional<TaskResponse> updateTask(Long id, UpdateTaskRequest request);
    
    boolean deleteTask(Long id);
    
    List<TaskResponse> getTasksByUserId(Long userId);
    
    List<TaskResponse> getTasksByUserIdAndDate(Long userId, LocalDate date);
    
    List<TaskResponse> getCompletedTasksByUserId(Long userId);
    
    List<TaskResponse> getPendingTasksByUserId(Long userId);
} 