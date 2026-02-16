package com.examly.springapp.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Table(name = "health_records")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class HealthRecord {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "plant_id", nullable = false)
    private Plant plant;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private HealthStatus previousStatus;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private HealthStatus currentStatus;
    
    @Column(columnDefinition = "TEXT")
    private String symptoms;
    
    @Column(columnDefinition = "TEXT")
    private String treatment;
    
    @Column(columnDefinition = "TEXT")
    private String notes;
    
    @Column(nullable = false)
    private LocalDateTime recordedDate = LocalDateTime.now();
    
    public enum HealthStatus {
        HEALTHY, NEEDS_ATTENTION, SICK, RECOVERING, CRITICAL
    }
}