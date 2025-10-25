package com.dailytask.controller;

import com.dailytask.dto.request.CreateTaskRequest;
import com.dailytask.dto.request.UpdateTaskRequest;
import com.dailytask.dto.response.TaskResponse;
import com.dailytask.service.TaskService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "*")
public class TaskController {

    @Autowired
    private TaskService taskService;

    @GetMapping
    public List<TaskResponse> getAllTasks() {
        return taskService.getAllTasks();
    }

    @GetMapping("/{id}")
    public ResponseEntity<TaskResponse> getTaskById(@PathVariable Long id) {
        Optional<TaskResponse> task = taskService.getTaskById(id);
        return task.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public List<TaskResponse> getTasksByUserId(@PathVariable Long userId) {
        return taskService.getTasksByUserId(userId);
    }

    @GetMapping("/user/{userId}/date/{date}")
    public List<TaskResponse> getTasksByUserIdAndDate(@PathVariable Long userId, @PathVariable String date) {
        LocalDate taskDate = LocalDate.parse(date);
        return taskService.getTasksByUserIdAndDate(userId, taskDate);
    }

    @GetMapping("/user/{userId}/completed")
    public List<TaskResponse> getCompletedTasksByUserId(@PathVariable Long userId) {
        return taskService.getCompletedTasksByUserId(userId);
    }

    @GetMapping("/user/{userId}/pending")
    public List<TaskResponse> getPendingTasksByUserId(@PathVariable Long userId) {
        return taskService.getPendingTasksByUserId(userId);
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<TaskResponse> createTask(@PathVariable Long userId, @Valid @RequestBody CreateTaskRequest request) {
        TaskResponse task = taskService.createTask(request, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(task);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskResponse> updateTask(@PathVariable Long id, @Valid @RequestBody UpdateTaskRequest request) {
        Optional<TaskResponse> updatedTask = taskService.updateTask(id, request);
        return updatedTask.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        if (taskService.deleteTask(id)) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
} 