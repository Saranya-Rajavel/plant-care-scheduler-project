package com.examly.springapp.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import com.examly.springapp.entity.Plant;
import com.examly.springapp.entity.Plant.HealthStatus;
import java.util.List;

@Repository
public interface PlantRepository extends JpaRepository<Plant, Long> {
    Page<Plant> findByOwnerId(Long ownerId, Pageable pageable);
    
    @Query("SELECT p FROM Plant p WHERE p.owner.id = :ownerId AND " +
           "(:name IS NULL OR :name = '' OR LOWER(p.name) LIKE LOWER(CONCAT('%', :name, '%'))) AND " +
           "(:healthStatus IS NULL OR p.healthStatus = :healthStatus) AND " +
           "(:location IS NULL OR :location = '' OR LOWER(p.location) LIKE LOWER(CONCAT('%', :location, '%'))) AND " +
           "(:speciesId IS NULL OR p.species.id = :speciesId)")
    Page<Plant> findByOwnerIdWithFilters(@Param("ownerId") Long ownerId,
                                        @Param("name") String name,
                                        @Param("healthStatus") HealthStatus healthStatus,
                                        @Param("location") String location,
                                        @Param("speciesId") Long speciesId,
                                        Pageable pageable);
    
    @Query("SELECT COUNT(p) FROM Plant p WHERE p.owner.id = :ownerId AND (:status IS NULL OR p.healthStatus = :status)")
    Long countByOwnerIdAndHealthStatus(@Param("ownerId") Long ownerId, @Param("status") HealthStatus status);
    
    List<Plant> findByOwnerIdAndHealthStatus(Long ownerId, HealthStatus healthStatus);
    
    Long countByOwnerId(Long ownerId);
}