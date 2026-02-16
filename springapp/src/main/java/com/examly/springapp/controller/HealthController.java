package com.examly.springapp.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.entity.HealthRecord;
import com.examly.springapp.entity.Plant;
import com.examly.springapp.repository.HealthRecordRepository;
import com.examly.springapp.repository.PlantRepository;
import com.examly.springapp.service.UserDetailsImpl;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/health")
public class HealthController {
    
    @Autowired
    private HealthRecordRepository healthRecordRepository;
    
    @Autowired
    private PlantRepository plantRepository;
    
    @PostMapping("/record")
    @PreAuthorize("hasRole('PLANT_OWNER') or hasRole('SPECIALIST') or hasRole('ADMIN')")
    public ResponseEntity<?> addHealthRecord(@Valid @RequestBody HealthRecordRequest request, Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        Plant plant = plantRepository.findById(request.getPlantId()).orElseThrow();
        
        // Check ownership or role-based access
        boolean hasAccess = plant.getOwner().getId().equals(userDetails.getId()) ||
                           userDetails.getAuthorities().stream().anyMatch(a -> 
                               a.getAuthority().equals("ROLE_SPECIALIST") || 
                               a.getAuthority().equals("ROLE_ADMIN"));
        
        if (!hasAccess) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        HealthRecord record = new HealthRecord();
        record.setPlant(plant);
        record.setPreviousStatus(HealthRecord.HealthStatus.valueOf(request.getPreviousStatus()));
        record.setCurrentStatus(HealthRecord.HealthStatus.valueOf(request.getCurrentStatus()));
        record.setSymptoms(request.getSymptoms());
        record.setTreatment(request.getTreatment());
        record.setNotes(request.getNotes());
        
        // Update plant health status
        plant.setHealthStatus(Plant.HealthStatus.valueOf(request.getCurrentStatus()));
        plantRepository.save(plant);
        
        HealthRecord savedRecord = healthRecordRepository.save(record);
        return ResponseEntity.ok(savedRecord);
    }
    
    @GetMapping("/plant/{plantId}")
    @PreAuthorize("hasRole('PLANT_OWNER') or hasRole('SPECIALIST') or hasRole('ADMIN')")
    public ResponseEntity<List<HealthRecord>> getPlantHealthHistory(@PathVariable Long plantId, Authentication authentication) {
        Plant plant = plantRepository.findById(plantId).orElseThrow();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        
        // Check ownership or role-based access
        boolean hasAccess = plant.getOwner().getId().equals(userDetails.getId()) ||
                           userDetails.getAuthorities().stream().anyMatch(a -> 
                               a.getAuthority().equals("ROLE_SPECIALIST") || 
                               a.getAuthority().equals("ROLE_ADMIN"));
        
        if (!hasAccess) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        List<HealthRecord> records = healthRecordRepository.findByPlantIdOrderByRecordedDateDesc(plantId);
        return ResponseEntity.ok(records);
    }
    
    @GetMapping("/my-records")
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<List<HealthRecord>> getMyHealthRecords(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        List<HealthRecord> records = healthRecordRepository.findByOwnerIdOrderByRecordedDateDesc(userDetails.getId());
        return ResponseEntity.ok(records);
    }
    
    public static class HealthRecordRequest {
        private Long plantId;
        private String previousStatus;
        private String currentStatus;
        private String symptoms;
        private String treatment;
        private String notes;
        
        // Getters and setters
        public Long getPlantId() { return plantId; }
        public void setPlantId(Long plantId) { this.plantId = plantId; }
        public String getPreviousStatus() { return previousStatus; }
        public void setPreviousStatus(String previousStatus) { this.previousStatus = previousStatus; }
        public String getCurrentStatus() { return currentStatus; }
        public void setCurrentStatus(String currentStatus) { this.currentStatus = currentStatus; }
        public String getSymptoms() { return symptoms; }
        public void setSymptoms(String symptoms) { this.symptoms = symptoms; }
        public String getTreatment() { return treatment; }
        public void setTreatment(String treatment) { this.treatment = treatment; }
        public String getNotes() { return notes; }
        public void setNotes(String notes) { this.notes = notes; }
    }
}