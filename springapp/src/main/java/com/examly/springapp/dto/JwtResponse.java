package com.examly.springapp.dto;

import lombok.Data;
import lombok.AllArgsConstructor;
import com.examly.springapp.entity.User.Role;

@Data
@AllArgsConstructor
public class JwtResponse {
    private String token;
    private String type = "Bearer";
    private Long id;
    private String email;
    private String firstName;
    private String lastName;
    private Role role;
    private Boolean isPremium;
    
    public JwtResponse(String token, Long id, String email, String firstName, String lastName, Role role, Boolean isPremium) {
        this.token = token;
        this.id = id;
        this.email = email;
        this.firstName = firstName;
        this.lastName = lastName;
        this.role = role;
        this.isPremium = isPremium;
    }
}