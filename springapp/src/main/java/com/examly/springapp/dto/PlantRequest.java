package com.examly.springapp.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import com.examly.springapp.entity.Plant.HealthStatus;

@Data
public class PlantRequest {
    @NotBlank(message = "Plant name is required")
    private String name;
    
    @NotNull(message = "Species ID is required")
    private Long speciesId;
    
    private HealthStatus healthStatus = HealthStatus.HEALTHY;
    
    private String location;
    
    private String notes;
    
    private String imageUrl;
}