package com.examly.springapp.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.entity.CareTask;
import com.examly.springapp.entity.CareTask.TaskStatus;
import com.examly.springapp.entity.Plant;
import com.examly.springapp.repository.CareTaskRepository;
import com.examly.springapp.repository.PlantRepository;
import com.examly.springapp.service.UserDetailsImpl;
import java.time.LocalDateTime;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.Map;
import java.util.HashMap;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/tasks")
public class CareTaskController {
    @Autowired
    private CareTaskRepository careTaskRepository;
    
    @Autowired
    private PlantRepository plantRepository;
    
    @GetMapping
    @PreAuthorize("hasRole('PLANT_OWNER') or hasRole('SPECIALIST') or hasRole('ADMIN')")
    public ResponseEntity<List<CareTask>> getUserTasks(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        List<CareTask> tasks = careTaskRepository.findByOwnerId(userDetails.getId());
        return ResponseEntity.ok(tasks);
    }
    
    @GetMapping("/upcoming")
    @PreAuthorize("hasRole('PLANT_OWNER') or hasRole('SPECIALIST') or hasRole('ADMIN')")
    public ResponseEntity<List<CareTask>> getUpcomingTasks(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        List<CareTask> tasks = careTaskRepository.findUpcomingTasks(userDetails.getId());
        return ResponseEntity.ok(tasks);
    }
    
    @PutMapping("/{id}/complete")
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<?> completeTask(@PathVariable Long id, Authentication authentication) {
        Optional<CareTask> taskOpt = careTaskRepository.findById(id);
        
        if (taskOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        CareTask task = taskOpt.get();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        
        if (!task.getPlant().getOwner().getId().equals(userDetails.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        task.setStatus(TaskStatus.COMPLETED);
        task.setCompletedDate(LocalDateTime.now());
        
        CareTask updatedTask = careTaskRepository.save(task);
        return ResponseEntity.ok(updatedTask);
    }
    
    @PostMapping
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<?> addTask(@Valid @RequestBody CareTaskRequest request, Authentication authentication) {
        try {
            UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
            Plant plant = plantRepository.findById(request.getPlantId())
                .orElseThrow(() -> new RuntimeException("Plant not found"));
            
            if (!plant.getOwner().getId().equals(userDetails.getId())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            
            CareTask task = new CareTask();
            task.setPlant(plant);
            task.setTaskType(request.getTaskType());
            task.setScheduledDate(request.getScheduledDate());
            task.setPriority(request.getPriority());
            task.setNotes(request.getNotes());
            task.setStatus(TaskStatus.PENDING);
            
            CareTask savedTask = careTaskRepository.save(task);
            return ResponseEntity.ok(savedTask);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Error creating task: " + e.getMessage());
            return ResponseEntity.status(500).body(error);
        }
    }
    
    @GetMapping("/by-status")
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<List<CareTask>> getTasksByStatus(
            @RequestParam TaskStatus status,
            Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        List<CareTask> tasks = careTaskRepository.findByOwnerIdAndStatus(userDetails.getId(), status);
        return ResponseEntity.ok(tasks);
    }
    
    @GetMapping("/overdue")
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<List<CareTask>> getOverdueTasks(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        LocalDateTime now = LocalDateTime.now();
        List<CareTask> tasks = careTaskRepository.findOverdueTasks(userDetails.getId(), now);
        return ResponseEntity.ok(tasks);
    }
    
    @PutMapping("/{id}/status")
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<?> updateTaskStatus(
            @PathVariable Long id,
            @RequestParam TaskStatus status,
            Authentication authentication) {
        try {
            Optional<CareTask> taskOpt = careTaskRepository.findById(id);
            if (taskOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            
            CareTask task = taskOpt.get();
            UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
            
            if (!task.getPlant().getOwner().getId().equals(userDetails.getId())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            
            task.setStatus(status);
            if (status == TaskStatus.COMPLETED) {
                task.setCompletedDate(LocalDateTime.now());
            }
            
            CareTask updatedTask = careTaskRepository.save(task);
            return ResponseEntity.ok(updatedTask);
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Error updating task: " + e.getMessage());
            return ResponseEntity.status(500).body(error);
        }
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<?> deleteTask(@PathVariable Long id, Authentication authentication) {
        try {
            Optional<CareTask> taskOpt = careTaskRepository.findById(id);
            if (taskOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            
            CareTask task = taskOpt.get();
            UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
            
            if (!task.getPlant().getOwner().getId().equals(userDetails.getId())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            
            careTaskRepository.delete(task);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Error deleting task: " + e.getMessage());
            return ResponseEntity.status(500).body(error);
        }
    }
    
    @GetMapping("/plant/{plantId}")
    @PreAuthorize("hasRole('PLANT_OWNER') or hasRole('SPECIALIST') or hasRole('ADMIN')")
    public ResponseEntity<List<CareTask>> getPlantTasks(@PathVariable Long plantId) {
        List<CareTask> tasks = careTaskRepository.findByPlantId(plantId);
        return ResponseEntity.ok(tasks);
    }
    
    public static class CareTaskRequest {
        private Long plantId;
        private CareTask.TaskType taskType;
        private LocalDateTime scheduledDate;
        private CareTask.Priority priority = CareTask.Priority.MEDIUM;
        private String notes;
        
        // Getters and setters
        public Long getPlantId() { return plantId; }
        public void setPlantId(Long plantId) { this.plantId = plantId; }
        public CareTask.TaskType getTaskType() { return taskType; }
        public void setTaskType(CareTask.TaskType taskType) { this.taskType = taskType; }
        public LocalDateTime getScheduledDate() { return scheduledDate; }
        public void setScheduledDate(LocalDateTime scheduledDate) { this.scheduledDate = scheduledDate; }
        public CareTask.Priority getPriority() { return priority; }
        public void setPriority(CareTask.Priority priority) { this.priority = priority; }
        public String getNotes() { return notes; }
        public void setNotes(String notes) { this.notes = notes; }
    }
}