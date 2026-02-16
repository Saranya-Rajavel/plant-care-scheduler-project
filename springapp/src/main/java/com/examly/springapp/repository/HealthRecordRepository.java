package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.examly.springapp.entity.HealthRecord;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface HealthRecordRepository extends JpaRepository<HealthRecord, Long> {
    List<HealthRecord> findByPlantIdOrderByRecordedDateDesc(Long plantId);
    
    @Query("SELECT hr FROM HealthRecord hr WHERE hr.plant.owner.id = :ownerId ORDER BY hr.recordedDate DESC")
    List<HealthRecord> findByOwnerIdOrderByRecordedDateDesc(@Param("ownerId") Long ownerId);
    
    @Query("SELECT hr FROM HealthRecord hr WHERE hr.recordedDate BETWEEN :start AND :end")
    List<HealthRecord> findByRecordedDateBetween(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);
}