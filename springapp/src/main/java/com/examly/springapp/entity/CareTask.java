package com.examly.springapp.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDateTime;

@Entity
@Table(name = "care_tasks")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CareTask {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "plant_id", nullable = false)
    @JsonIgnoreProperties({"owner", "careTasks"})
    private Plant plant;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TaskType taskType;
    
    @Column(nullable = false)
    private LocalDateTime scheduledDate;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TaskStatus status = TaskStatus.PENDING;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Priority priority = Priority.MEDIUM;
    
    @Column(columnDefinition = "TEXT")
    private String notes;
    
    private LocalDateTime completedDate;
    
    public enum TaskType {
        WATERING, FERTILIZING, PRUNING, REPOTTING, PEST_CHECK
    }
    
    public enum TaskStatus {
        PENDING, COMPLETED, OVERDUE, SKIPPED
    }
    
    public enum Priority {
        LOW, MEDIUM, HIGH, URGENT
    }
}