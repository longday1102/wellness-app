package com.dailytask.controller;

import com.dailytask.dto.request.CreateReflectionRequest;
import com.dailytask.dto.request.UpdateReflectionRequest;
import com.dailytask.dto.response.ReflectionResponse;
import com.dailytask.service.ReflectionService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/reflections")
@CrossOrigin(origins = "*")
public class ReflectionController {

    @Autowired
    private ReflectionService reflectionService;

    @GetMapping
    public List<ReflectionResponse> getAllReflections() {
        return reflectionService.getAllReflections();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ReflectionResponse> getReflectionById(@PathVariable Long id) {
        return reflectionService.getReflectionById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public List<ReflectionResponse> getReflectionsByUserId(@PathVariable Long userId) {
        return reflectionService.getReflectionsByUserId(userId);
    }

    @GetMapping("/user/{userId}/date/{date}")
    public ResponseEntity<ReflectionResponse> getReflectionByUserIdAndDate(@PathVariable Long userId, @PathVariable String date) {
        LocalDate reflectionDate = LocalDate.parse(date);
        return reflectionService.getReflectionByUserIdAndDate(userId, reflectionDate)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}/range")
    public List<ReflectionResponse> getReflectionsByDateRange(@PathVariable Long userId,
                                                     @RequestParam String startDate,
                                                     @RequestParam String endDate) {
        LocalDate start = LocalDate.parse(startDate);
        LocalDate end = LocalDate.parse(endDate);
        return reflectionService.getReflectionsByDateRange(userId, start, end);
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<ReflectionResponse> createReflection(@PathVariable Long userId, @Valid @RequestBody CreateReflectionRequest request) {
        ReflectionResponse response = reflectionService.createReflection(request, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ReflectionResponse> updateReflection(@PathVariable Long id, @Valid @RequestBody UpdateReflectionRequest request) {
        return reflectionService.updateReflection(id, request)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReflection(@PathVariable Long id) {
        if (reflectionService.deleteReflection(id)) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}