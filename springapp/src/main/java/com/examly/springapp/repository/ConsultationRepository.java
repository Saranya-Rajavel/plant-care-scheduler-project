package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.examly.springapp.entity.Consultation;
import com.examly.springapp.entity.Consultation.ConsultationStatus;
import java.util.List;

@Repository
public interface ConsultationRepository extends JpaRepository<Consultation, Long> {
    List<Consultation> findByClientId(Long clientId);
    
    List<Consultation> findBySpecialistId(Long specialistId);
    
    List<Consultation> findBySpecialistIdAndStatus(Long specialistId, ConsultationStatus status);
    
    List<Consultation> findByClientIdAndStatus(Long clientId, ConsultationStatus status);
    
    List<Consultation> findByClientIdAndPlantId(Long clientId, Long plantId);
}