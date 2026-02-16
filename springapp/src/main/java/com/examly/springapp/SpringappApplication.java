package com.examly.springapp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class SpringappApplication {
    public static void main(String[] args) {
        SpringApplication.run(SpringappApplication.class, args);
        System.out.println("\n🌱 Plant Care Scheduler Application Started Successfully!");
        System.out.println("📊 Backend API: http://localhost:8080");
        System.out.println("🌐 Frontend: http://localhost:8081");
        System.out.println("🗄️  H2 Console: http://localhost:8080/h2-console");
        System.out.println("\n👥 Demo Accounts:");
        System.out.println("   Admin: admin@plantcare.com / admin123");
        System.out.println("   Plant Owner: owner@plantcare.com / owner123");
        System.out.println("   Specialist: specialist@plantcare.com / specialist123\n");
    }
}
