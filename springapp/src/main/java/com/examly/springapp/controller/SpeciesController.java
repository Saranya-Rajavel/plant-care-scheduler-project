package com.examly.springapp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.examly.springapp.entity.Species;
import com.examly.springapp.repository.SpeciesRepository;
import java.util.List;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/species")
public class SpeciesController {
    @Autowired
    private SpeciesRepository speciesRepository;
    
    @GetMapping
    public ResponseEntity<List<Species>> getAllSpecies() {
        List<Species> species = speciesRepository.findAll();
        return ResponseEntity.ok(species);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Species> getSpeciesById(@PathVariable Long id) {
        return speciesRepository.findById(id)
                .map(species -> ResponseEntity.ok().body(species))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<Species>> searchSpecies(@RequestParam String name) {
        List<Species> species = speciesRepository.findByNameContainingIgnoreCase(name);
        return ResponseEntity.ok(species);
    }
}