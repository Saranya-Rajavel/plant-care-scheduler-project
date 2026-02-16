package com.examly.springapp.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import com.examly.springapp.entity.User;
import java.util.Optional;
import java.util.List;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    
    Boolean existsByEmail(String email);
    
    @Query("SELECT u FROM User u WHERE u.role = 'SPECIALIST' AND u.isActive = true")
    List<User> findActiveSpecialists();
    
    @Query("SELECT u FROM User u WHERE u.isPremium = true")
    List<User> findPremiumUsers();
    
    List<User> findByRoleAndIsActive(User.Role role, Boolean isActive);
}