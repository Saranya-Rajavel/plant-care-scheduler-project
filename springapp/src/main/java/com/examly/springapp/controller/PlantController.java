package com.examly.springapp.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.dto.PlantRequest;
import com.examly.springapp.entity.Plant;
import com.examly.springapp.entity.Plant.HealthStatus;
import com.examly.springapp.entity.Species;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.*;
import com.examly.springapp.service.UserDetailsImpl;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "https://8081-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io", maxAge = 3600, allowCredentials = "true")
@RestController
@RequestMapping("/api/plants")
public class PlantController {
    @Autowired
    private PlantRepository plantRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private SpeciesRepository speciesRepository;
    
    @GetMapping
    @PreAuthorize("hasRole('PLANT_OWNER') or hasRole('SPECIALIST') or hasRole('ADMIN')")
    public ResponseEntity<Page<Plant>> getUserPlants(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(required = false) String name,
            @RequestParam(required = false) HealthStatus healthStatus,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) Long speciesId,
            Authentication authentication) {
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        Pageable pageable = PageRequest.of(page, size);
        
        // Convert empty strings to null
        String searchName = (name != null && name.trim().isEmpty()) ? null : name;
        String searchLocation = (location != null && location.trim().isEmpty()) ? null : location;
        
        Page<Plant> plants = plantRepository.findByOwnerIdWithFilters(
                userDetails.getId(), searchName, healthStatus, searchLocation, speciesId, pageable);
        
        System.out.println("Found " + plants.getTotalElements() + " plants for user " + userDetails.getId());
        
        return ResponseEntity.ok(plants);
    }
    
    @PostMapping
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<?> addPlant(@Valid @RequestBody PlantRequest plantRequest, Authentication authentication) {
        try {
            UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
            User owner = userRepository.findById(userDetails.getId())
                .orElseThrow(() -> new RuntimeException("User not found"));
            
            if (plantRequest.getSpeciesId() == null) {
                Map<String, String> error = new HashMap<>();
                error.put("message", "Species ID is required");
                return ResponseEntity.badRequest().body(error);
            }
            
            Species species = speciesRepository.findById(plantRequest.getSpeciesId())
                .orElseThrow(() -> new RuntimeException("Species not found with ID: " + plantRequest.getSpeciesId()));
            
            Plant plant = new Plant();
            plant.setName(plantRequest.getName());
            plant.setSpecies(species);
            plant.setHealthStatus(plantRequest.getHealthStatus() != null ? plantRequest.getHealthStatus() : HealthStatus.HEALTHY);
            plant.setLocation(plantRequest.getLocation());
            plant.setNotes(plantRequest.getNotes());
            plant.setImageUrl(plantRequest.getImageUrl());
            plant.setOwner(owner);
            
            Plant savedPlant = plantRepository.save(plant);
            return ResponseEntity.ok(savedPlant);
        } catch (Exception e) {
            e.printStackTrace();
            Map<String, String> error = new HashMap<>();
            error.put("message", "Error creating plant: " + e.getMessage());
            return ResponseEntity.status(500).body(error);
        }
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<?> updatePlant(@PathVariable Long id, @Valid @RequestBody PlantRequest plantRequest, 
                                        Authentication authentication) {
        try {
            UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
            Optional<Plant> plantOpt = plantRepository.findById(id);
            
            if (plantOpt.isEmpty()) {
                return ResponseEntity.notFound().build();
            }
            
            Plant plant = plantOpt.get();
            if (!plant.getOwner().getId().equals(userDetails.getId())) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
            
            Species species = speciesRepository.findById(plantRequest.getSpeciesId())
                .orElseThrow(() -> new RuntimeException("Species not found with ID: " + plantRequest.getSpeciesId()));
            
            plant.setName(plantRequest.getName());
            plant.setSpecies(species);
            plant.setHealthStatus(plantRequest.getHealthStatus() != null ? plantRequest.getHealthStatus() : HealthStatus.HEALTHY);
            plant.setLocation(plantRequest.getLocation());
            plant.setNotes(plantRequest.getNotes());
            plant.setImageUrl(plantRequest.getImageUrl());
            
            Plant updatedPlant = plantRepository.save(plant);
            return ResponseEntity.ok(updatedPlant);
        } catch (Exception e) {
            e.printStackTrace();
            Map<String, String> error = new HashMap<>();
            error.put("message", "Error updating plant: " + e.getMessage());
            return ResponseEntity.status(500).body(error);
        }
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<?> deletePlant(@PathVariable Long id, Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        Optional<Plant> plantOpt = plantRepository.findById(id);
        
        if (plantOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        Plant plant = plantOpt.get();
        if (!plant.getOwner().getId().equals(userDetails.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        plantRepository.delete(plant);
        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/stats")
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<Map<String, Long>> getPlantStats(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        
        Map<String, Long> stats = new HashMap<>();
        stats.put("total", plantRepository.countByOwnerId(userDetails.getId()));
        stats.put("healthy", plantRepository.countByOwnerIdAndHealthStatus(userDetails.getId(), HealthStatus.HEALTHY));
        stats.put("needsAttention", plantRepository.countByOwnerIdAndHealthStatus(userDetails.getId(), HealthStatus.NEEDS_ATTENTION));
        stats.put("sick", plantRepository.countByOwnerIdAndHealthStatus(userDetails.getId(), HealthStatus.SICK));
        
        return ResponseEntity.ok(stats);
    }
}