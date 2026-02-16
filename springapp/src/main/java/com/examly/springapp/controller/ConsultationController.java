package com.examly.springapp.controller;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.entity.Consultation;
import com.examly.springapp.entity.Consultation.ConsultationStatus;
import com.examly.springapp.entity.Plant;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.*;
import com.examly.springapp.service.UserDetailsImpl;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/consultations")
public class ConsultationController {
    @Autowired
    private ConsultationRepository consultationRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private PlantRepository plantRepository;
    
    @PostMapping("/request")
    @PreAuthorize("hasRole('PLANT_OWNER') or hasRole('ADMIN')")
    public ResponseEntity<?> requestConsultation(@RequestParam Long specialistId, 
                                               @RequestParam Long plantId,
                                               Authentication authentication) {
        try {
            UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
            User client = userRepository.findById(userDetails.getId()).orElseThrow();
            User specialist = userRepository.findById(specialistId).orElseThrow();
            Plant plant = plantRepository.findById(plantId).orElseThrow();
            
            // Check if plant belongs to the client
            if (!plant.getOwner().getId().equals(client.getId()) && !client.getRole().toString().equals("ADMIN")) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).body("You can only request consultations for your own plants");
            }
            
            Consultation consultation = new Consultation();
            consultation.setClient(client);
            consultation.setSpecialist(specialist);
            consultation.setPlant(plant);
            consultation.setStatus(ConsultationStatus.REQUESTED);
            
            Consultation savedConsultation = consultationRepository.save(consultation);
            return ResponseEntity.ok(savedConsultation);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error creating consultation: " + e.getMessage());
        }
    }
    
    @GetMapping("/my-requests")
    @PreAuthorize("hasRole('PLANT_OWNER')")
    public ResponseEntity<List<Consultation>> getMyConsultations(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        List<Consultation> consultations = consultationRepository.findByClientId(userDetails.getId());
        
        // Force load lazy relationships
        consultations.forEach(consultation -> {
            consultation.getSpecialist().getFirstName();
            consultation.getPlant().getName();
            if (consultation.getPlant().getSpecies() != null) {
                consultation.getPlant().getSpecies().getName();
            }
        });
        
        return ResponseEntity.ok(consultations);
    }
    
    @GetMapping("/specialist")
    @PreAuthorize("hasRole('SPECIALIST')")
    public ResponseEntity<List<Consultation>> getSpecialistConsultations(Authentication authentication) {
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        List<Consultation> consultations = consultationRepository.findBySpecialistId(userDetails.getId());
        
        // Force load lazy relationships
        consultations.forEach(consultation -> {
            consultation.getClient().getFirstName();
            consultation.getPlant().getName();
            if (consultation.getPlant().getSpecies() != null) {
                consultation.getPlant().getSpecies().getName();
            }
        });
        
        return ResponseEntity.ok(consultations);
    }
    
    @GetMapping("/specialists")
    public ResponseEntity<List<User>> getSpecialists() {
        List<User> specialists = userRepository.findByRoleAndIsActive(User.Role.SPECIALIST, true);
        // Clear sensitive data
        specialists.forEach(specialist -> {
            specialist.setPassword(null);
        });
        return ResponseEntity.ok(specialists);
    }
    
    @PutMapping("/{id}/accept")
    @PreAuthorize("hasRole('SPECIALIST')")
    public ResponseEntity<?> acceptConsultation(@PathVariable Long id, Authentication authentication) {
        Optional<Consultation> consultationOpt = consultationRepository.findById(id);
        
        if (consultationOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        
        Consultation consultation = consultationOpt.get();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        
        if (!consultation.getSpecialist().getId().equals(userDetails.getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
        }
        
        consultation.setStatus(ConsultationStatus.ACCEPTED);
        Consultation updatedConsultation = consultationRepository.save(consultation);
        return ResponseEntity.ok(updatedConsultation);
    }
}