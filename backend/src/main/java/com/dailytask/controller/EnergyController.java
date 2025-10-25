package com.dailytask.controller;

import com.dailytask.dto.request.CreateEnergyAssessmentRequest;
import com.dailytask.dto.request.UpdateEnergyAssessmentRequest;
import com.dailytask.dto.response.EnergyAssessmentResponse;
import com.dailytask.service.EnergyService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/energy")
@CrossOrigin(origins = "*")
public class EnergyController {

    @Autowired
    private EnergyService energyService;

    @GetMapping
    public List<EnergyAssessmentResponse> getAllEnergyAssessments() {
        return energyService.getAllEnergyAssessments();
    }

    @GetMapping("/{id}")
    public ResponseEntity<EnergyAssessmentResponse> getEnergyAssessmentById(@PathVariable Long id) {
        return energyService.getEnergyAssessmentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public List<EnergyAssessmentResponse> getEnergyAssessmentsByUserId(@PathVariable Long userId) {
        return energyService.getEnergyAssessmentsByUserId(userId);
    }

    @GetMapping("/user/{userId}/date/{date}")
    public ResponseEntity<EnergyAssessmentResponse> getEnergyAssessmentByUserIdAndDate(@PathVariable Long userId, @PathVariable String date) {
        LocalDate assessmentDate = LocalDate.parse(date);
        return energyService.getEnergyAssessmentByUserIdAndDate(userId, assessmentDate)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}/range")
    public List<EnergyAssessmentResponse> getEnergyAssessmentsByDateRange(@PathVariable Long userId,
                                                                 @RequestParam String startDate,
                                                                 @RequestParam String endDate) {
        LocalDate start = LocalDate.parse(startDate);
        LocalDate end = LocalDate.parse(endDate);
        return energyService.getEnergyAssessmentsByDateRange(userId, start, end);
    }

    @GetMapping("/user/{userId}/average")
    public ResponseEntity<Double> getAverageEnergyLevel(@PathVariable Long userId,
                                                       @RequestParam String startDate,
                                                       @RequestParam String endDate) {
        LocalDate start = LocalDate.parse(startDate);
        LocalDate end = LocalDate.parse(endDate);
        Double average = energyService.getAverageEnergyLevel(userId, start, end);
        return ResponseEntity.ok(average);
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<EnergyAssessmentResponse> createEnergyAssessment(@PathVariable Long userId, @Valid @RequestBody CreateEnergyAssessmentRequest request) {
        EnergyAssessmentResponse response = energyService.createEnergyAssessment(request, userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<EnergyAssessmentResponse> updateEnergyAssessment(@PathVariable Long id, @Valid @RequestBody UpdateEnergyAssessmentRequest request) {
        return energyService.updateEnergyAssessment(id, request)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEnergyAssessment(@PathVariable Long id) {
        if (energyService.deleteEnergyAssessment(id)) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}