package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/admin")
public class AdminController {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PlantRepository plantRepository;
    
    @Autowired
    private CareTaskRepository careTaskRepository;
    
    @Autowired
    private ConsultationRepository consultationRepository;
    
    @GetMapping("/users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<User>> getAllUsers() {
        List<User> users = userRepository.findAll();
        return ResponseEntity.ok(users);
    }
    
    @PutMapping("/users/{id}/toggle-active")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> toggleUserActive(@PathVariable Long id) {
        User user = userRepository.findById(id).orElseThrow();
        user.setIsActive(!user.getIsActive());
        userRepository.save(user);
        return ResponseEntity.ok(user);
    }
    
    @PutMapping("/users/{id}/toggle-premium")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> toggleUserPremium(@PathVariable Long id) {
        User user = userRepository.findById(id).orElseThrow();
        user.setIsPremium(!user.getIsPremium());
        userRepository.save(user);
        return ResponseEntity.ok(user);
    }
    
    @PutMapping("/users/{id}/role")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> updateUserRole(@PathVariable Long id, @RequestParam String role) {
        User user = userRepository.findById(id).orElseThrow();
        user.setRole(User.Role.valueOf(role));
        userRepository.save(user);
        return ResponseEntity.ok(user);
    }
    
    @DeleteMapping("/users/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/analytics")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> getSystemAnalytics() {
        Map<String, Object> analytics = new HashMap<>();
        
        // User statistics
        long totalUsers = userRepository.count();
        long activeUsers = userRepository.findAll().stream().mapToLong(u -> u.getIsActive() ? 1 : 0).sum();
        long premiumUsers = userRepository.findAll().stream().mapToLong(u -> u.getIsPremium() ? 1 : 0).sum();
        long specialists = userRepository.findAll().stream().mapToLong(u -> u.getRole().toString().equals("SPECIALIST") && u.getIsActive() ? 1 : 0).sum();
        
        // Plant statistics
        long totalPlants = plantRepository.count();
        
        // Task statistics
        long totalTasks = careTaskRepository.count();
        long completedTasks = careTaskRepository.findAll().stream()
            .mapToLong(t -> t.getStatus().toString().equals("COMPLETED") ? 1 : 0).sum();
        
        // Consultation statistics
        long totalConsultations = consultationRepository.count();
        
        analytics.put("users", Map.of(
            "total", totalUsers,
            "active", activeUsers,
            "premium", premiumUsers,
            "specialists", specialists
        ));
        
        analytics.put("plants", Map.of("total", totalPlants));
        analytics.put("tasks", Map.of("total", totalTasks, "completed", completedTasks));
        analytics.put("consultations", Map.of("total", totalConsultations));
        
        return ResponseEntity.ok(analytics);
    }
}