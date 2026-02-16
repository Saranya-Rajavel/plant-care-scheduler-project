package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.examly.springapp.entity.CareTask;
import com.examly.springapp.entity.CareTask.TaskStatus;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface CareTaskRepository extends JpaRepository<CareTask, Long> {
    @Query("SELECT ct FROM CareTask ct JOIN FETCH ct.plant p JOIN FETCH p.species WHERE ct.plant.owner.id = :ownerId ORDER BY ct.scheduledDate DESC")
    List<CareTask> findByOwnerId(@Param("ownerId") Long ownerId);
    
    @Query("SELECT ct FROM CareTask ct JOIN FETCH ct.plant p JOIN FETCH p.species WHERE ct.plant.owner.id = :ownerId AND ct.status = 'PENDING' ORDER BY ct.scheduledDate ASC")
    List<CareTask> findUpcomingTasks(@Param("ownerId") Long ownerId);
    
    @Query("SELECT ct FROM CareTask ct JOIN FETCH ct.plant p JOIN FETCH p.species WHERE ct.plant.owner.id = :ownerId AND ct.status = :status")
    List<CareTask> findByOwnerIdAndStatus(@Param("ownerId") Long ownerId, @Param("status") TaskStatus status);
    
    @Query("SELECT ct FROM CareTask ct JOIN FETCH ct.plant p JOIN FETCH p.species WHERE ct.plant.owner.id = :ownerId AND ct.scheduledDate BETWEEN :start AND :end")
    List<CareTask> findByOwnerIdAndScheduledDateBetween(@Param("ownerId") Long ownerId, 
                                                       @Param("start") LocalDateTime start, 
                                                       @Param("end") LocalDateTime end);
    
    @Query("SELECT ct FROM CareTask ct JOIN FETCH ct.plant p JOIN FETCH p.species WHERE ct.plant.owner.id = :ownerId AND ct.status <> 'COMPLETED' AND ct.scheduledDate < :now")
    List<CareTask> findOverdueTasks(@Param("ownerId") Long ownerId, @Param("now") LocalDateTime now);
    
    @Query("SELECT ct FROM CareTask ct JOIN FETCH ct.plant p JOIN FETCH p.species WHERE ct.plant.id = :plantId")
    List<CareTask> findByPlantId(@Param("plantId") Long plantId);
}