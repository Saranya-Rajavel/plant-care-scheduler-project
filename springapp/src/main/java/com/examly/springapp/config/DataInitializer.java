package com.examly.springapp.config;

import com.examly.springapp.entity.*;
import com.examly.springapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private SpeciesRepository speciesRepository;
    
    @Autowired
    private PlantRepository plantRepository;
    
    @Autowired
    private CareTaskRepository careTaskRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private ConsultationRepository consultationRepository;

    @Override
    public void run(String... args) throws Exception {
        initializeData();
    }

    private void initializeData() {
        // Create Saranya user for frontend
        Optional<User> saranyaUser = userRepository.findByEmail("saranya@example.com");
        User user;
        if (saranyaUser.isEmpty()) {
            user = new User();
            user.setEmail("saranya@example.com");
            user.setPassword(passwordEncoder.encode("password123"));
            user.setFirstName("Saranya");
            user.setLastName("Kumar");
            user.setRole(User.Role.PLANT_OWNER);
            user.setIsPremium(true);
            user.setIsActive(true);
            user = userRepository.save(user);
        } else {
            user = saranyaUser.get();
        }
        
        // Create admin user
        Optional<User> adminUser = userRepository.findByEmail("admin@plantcare.com");
        if (adminUser.isEmpty()) {
            User admin = new User();
            admin.setEmail("admin@plantcare.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setRole(User.Role.ADMIN);
            admin.setIsPremium(false);
            admin.setIsActive(true);
            userRepository.save(admin);
        }
        
        // Create additional plant owners for more consultation data
        if (userRepository.findByEmail("john@example.com").isEmpty()) {
            User plantOwner = new User();
            plantOwner.setEmail("john@example.com");
            plantOwner.setPassword(passwordEncoder.encode("password123"));
            plantOwner.setFirstName("John");
            plantOwner.setLastName("Doe");
            plantOwner.setRole(User.Role.PLANT_OWNER);
            plantOwner.setIsPremium(true);
            plantOwner.setIsActive(true);
            userRepository.save(plantOwner);
        }

        // Create specialist users if not exists
        if (userRepository.findByEmail("jane.smith@plantcare.com").isEmpty()) {
            User specialist1 = new User();
            specialist1.setEmail("jane.smith@plantcare.com");
            specialist1.setPassword(passwordEncoder.encode("specialist123"));
            specialist1.setFirstName("Dr. Jane");
            specialist1.setLastName("Smith");
            specialist1.setRole(User.Role.SPECIALIST);
            specialist1.setIsPremium(false);
            specialist1.setIsActive(true);
            userRepository.save(specialist1);
        }

        if (userRepository.findByEmail("mike.johnson@plantcare.com").isEmpty()) {
            User specialist2 = new User();
            specialist2.setEmail("mike.johnson@plantcare.com");
            specialist2.setPassword(passwordEncoder.encode("specialist123"));
            specialist2.setFirstName("Dr. Mike");
            specialist2.setLastName("Johnson");
            specialist2.setRole(User.Role.SPECIALIST);
            specialist2.setIsPremium(false);
            specialist2.setIsActive(true);
            userRepository.save(specialist2);
        }

        if (userRepository.findByEmail("sarah.wilson@plantcare.com").isEmpty()) {
            User specialist3 = new User();
            specialist3.setEmail("sarah.wilson@plantcare.com");
            specialist3.setPassword(passwordEncoder.encode("specialist123"));
            specialist3.setFirstName("Dr. Sarah");
            specialist3.setLastName("Wilson");
            specialist3.setRole(User.Role.SPECIALIST);
            specialist3.setIsPremium(false);
            specialist3.setIsActive(true);
            userRepository.save(specialist3);
        }

        // Create species if not exists
        List<Species> roseSpeciesList = speciesRepository.findByNameContainingIgnoreCase("Rose");
        Species roseSpecies;
        if (roseSpeciesList.isEmpty()) {
            roseSpecies = new Species();
            roseSpecies.setName("Rose");
            roseSpecies.setCareInstructions("Water regularly, provide full sunlight");
            roseSpecies.setWaterFrequencyDays(3);
            roseSpecies.setLightRequirement("Full Sun");
            roseSpecies = speciesRepository.save(roseSpecies);
        } else {
            roseSpecies = roseSpeciesList.get(0);
        }

        List<Species> succulentSpeciesList = speciesRepository.findByNameContainingIgnoreCase("Succulent");
        Species succulentSpecies;
        if (succulentSpeciesList.isEmpty()) {
            succulentSpecies = new Species();
            succulentSpecies.setName("Succulent");
            succulentSpecies.setCareInstructions("Water sparingly, bright indirect light");
            succulentSpecies.setWaterFrequencyDays(7);
            succulentSpecies.setLightRequirement("Bright Indirect");
            succulentSpecies = speciesRepository.save(succulentSpecies);
        } else {
            succulentSpecies = succulentSpeciesList.get(0);
        }

        // Create more species for variety
        Species[] additionalSpecies = createAdditionalSpecies();
        
        // Create sample plants if not exists
        if (plantRepository.countByOwnerId(user.getId()) < 25) {
            // Clear existing plants to recreate with more data
            plantRepository.deleteAll(plantRepository.findByOwnerId(user.getId(), null).getContent());
            
            String[] plantNames = {
                "Sunny Rose", "Office Succulent", "Kitchen Basil", "Bedroom Snake Plant", "Living Room Monstera",
                "Bathroom Pothos", "Balcony Lavender", "Study Fiddle Leaf", "Dining Peace Lily", "Hallway Spider Plant",
                "Garden Tomato", "Window Aloe Vera", "Patio Mint", "Desk Cactus", "Corner Rubber Plant",
                "Shelf Philodendron", "Hanging Boston Fern", "Floor ZZ Plant", "Counter Jade Plant", "Entrance Dracaena",
                "Terrace Rosemary", "Closet Air Plant", "Nursery Baby Tears", "Garage Bamboo", "Attic Christmas Cactus",
                "Porch Geranium", "Shed Hosta", "Yard Marigold", "Deck Petunia", "Lawn Sunflower"
            };
            
            String[] locations = {
                "Living Room", "Bedroom", "Kitchen", "Bathroom", "Office", "Balcony", "Garden", "Study",
                "Dining Room", "Hallway", "Patio", "Window Sill", "Desk", "Corner", "Shelf", "Hanging",
                "Floor", "Counter", "Entrance", "Terrace", "Closet", "Nursery", "Garage", "Attic",
                "Porch", "Shed", "Yard", "Deck", "Lawn", "Greenhouse"
            };
            
            Plant.HealthStatus[] healthStatuses = {
                Plant.HealthStatus.HEALTHY, Plant.HealthStatus.HEALTHY, Plant.HealthStatus.HEALTHY,
                Plant.HealthStatus.NEEDS_ATTENTION, Plant.HealthStatus.NEEDS_ATTENTION,
                Plant.HealthStatus.SICK, Plant.HealthStatus.RECOVERING
            };
            
            String[] notes = {
                "Growing beautifully with regular care", "Needs repotting soon", "Perfect for beginners",
                "Showing signs of overwatering", "Recently pruned and looking fresh", "Recovering from pest treatment",
                "Excellent air purifier", "Low maintenance and thriving", "Blooming season approaching",
                "Needs more sunlight", "Perfect humidity levels", "Recently fertilized",
                "Propagated from mother plant", "Gift from a friend", "Rare variety specimen",
                "Fast growing and healthy", "Seasonal dormancy period", "Needs pest inspection",
                "Recently repotted", "Showing new growth", "Drought tolerant variety",
                "Fragrant leaves when touched", "Produces small flowers", "Climbing variety",
                "Compact desktop size", "Large statement plant", "Colorful foliage",
                "Medicinal properties", "Edible variety", "Night blooming species"
            };
            
            // Create 30 diverse plants
            for (int i = 0; i < 30; i++) {
                Plant plant = new Plant();
                plant.setName(plantNames[i % plantNames.length]);
                
                // Rotate through species including original ones
                if (i % 8 == 0) plant.setSpecies(roseSpecies);
                else if (i % 8 == 1) plant.setSpecies(succulentSpecies);
                else plant.setSpecies(additionalSpecies[(i % 6)]);
                
                plant.setHealthStatus(healthStatuses[i % healthStatuses.length]);
                plant.setLocation(locations[i % locations.length]);
                plant.setNotes(notes[i % notes.length]);
                plant.setOwner(user);
                plantRepository.save(plant);
            }

            // Create sample tasks for some plants
            List<Plant> userPlants = plantRepository.findByOwnerId(user.getId(), null).getContent();
            if (!userPlants.isEmpty()) {
                Plant firstPlant = userPlants.get(0);
                Plant secondPlant = userPlants.size() > 1 ? userPlants.get(1) : firstPlant;
                
                CareTask wateringTask = new CareTask();
                wateringTask.setPlant(firstPlant);
                wateringTask.setTaskType(CareTask.TaskType.WATERING);
                wateringTask.setScheduledDate(LocalDateTime.now().plusDays(1));
                wateringTask.setStatus(CareTask.TaskStatus.PENDING);
                wateringTask.setPriority(CareTask.Priority.HIGH);
                wateringTask.setNotes("Regular watering schedule");
                careTaskRepository.save(wateringTask);

                CareTask fertilizingTask = new CareTask();
                fertilizingTask.setPlant(firstPlant);
                fertilizingTask.setTaskType(CareTask.TaskType.FERTILIZING);
                fertilizingTask.setScheduledDate(LocalDateTime.now().plusDays(7));
                fertilizingTask.setStatus(CareTask.TaskStatus.PENDING);
                fertilizingTask.setPriority(CareTask.Priority.MEDIUM);
                fertilizingTask.setNotes("Monthly fertilizing");
                careTaskRepository.save(fertilizingTask);

                CareTask repottingTask = new CareTask();
                repottingTask.setPlant(secondPlant);
                repottingTask.setTaskType(CareTask.TaskType.REPOTTING);
                repottingTask.setScheduledDate(LocalDateTime.now().plusDays(3));
                repottingTask.setStatus(CareTask.TaskStatus.PENDING);
                repottingTask.setPriority(CareTask.Priority.HIGH);
                repottingTask.setNotes("Needs bigger pot");
                careTaskRepository.save(repottingTask);

                CareTask overdueTask = new CareTask();
                overdueTask.setPlant(secondPlant);
                overdueTask.setTaskType(CareTask.TaskType.PEST_CHECK);
                overdueTask.setScheduledDate(LocalDateTime.now().minusDays(2));
                overdueTask.setStatus(CareTask.TaskStatus.OVERDUE);
                overdueTask.setPriority(CareTask.Priority.URGENT);
                overdueTask.setNotes("Check for pests - overdue!");
                careTaskRepository.save(overdueTask);
            }

            System.out.println("Sample data with 30 plants initialized successfully!");
            
            // Create sample consultations
            List<User> specialists = userRepository.findByRoleAndIsActive(User.Role.SPECIALIST, true);
            if (!specialists.isEmpty() && !userPlants.isEmpty() && consultationRepository.count() == 0) {
                // Create multiple consultations for different specialists
                for (int i = 0; i < Math.min(3, specialists.size()) && i < userPlants.size(); i++) {
                    Consultation consultation = new Consultation();
                    consultation.setClient(user);
                    consultation.setSpecialist(specialists.get(i % specialists.size()));
                    consultation.setPlant(userPlants.get(i));
                    consultation.setStatus(Consultation.ConsultationStatus.REQUESTED);
                    consultation.setCreatedDate(LocalDateTime.now().minusDays(i));
                    consultationRepository.save(consultation);
                }
                
                // Create one accepted consultation
                if (userPlants.size() > 3) {
                    Consultation acceptedConsultation = new Consultation();
                    acceptedConsultation.setClient(user);
                    acceptedConsultation.setSpecialist(specialists.get(0));
                    acceptedConsultation.setPlant(userPlants.get(3));
                    acceptedConsultation.setStatus(Consultation.ConsultationStatus.ACCEPTED);
                    acceptedConsultation.setCreatedDate(LocalDateTime.now().minusDays(5));
                    acceptedConsultation.setNotes("Plant showing signs of overwatering. Recommend reducing frequency.");
                    consultationRepository.save(acceptedConsultation);
                }
                
                System.out.println("Sample consultations created!");
            }
        }
        
        System.out.println("Data initialization completed!");
    }
    
    private Species[] createAdditionalSpecies() {
        Species[] species = new Species[6];
        
        // Monstera
        if (speciesRepository.findByNameContainingIgnoreCase("Monstera").isEmpty()) {
            species[0] = new Species();
            species[0].setName("Monstera Deliciosa");
            species[0].setCareInstructions("Bright indirect light, water when top soil is dry");
            species[0].setWaterFrequencyDays(7);
            species[0].setLightRequirement("Bright Indirect");
            species[0] = speciesRepository.save(species[0]);
        } else {
            species[0] = speciesRepository.findByNameContainingIgnoreCase("Monstera").get(0);
        }
        
        // Snake Plant
        if (speciesRepository.findByNameContainingIgnoreCase("Snake").isEmpty()) {
            species[1] = new Species();
            species[1].setName("Snake Plant");
            species[1].setCareInstructions("Low light tolerant, water every 2-3 weeks");
            species[1].setWaterFrequencyDays(14);
            species[1].setLightRequirement("Low to Bright");
            species[1] = speciesRepository.save(species[1]);
        } else {
            species[1] = speciesRepository.findByNameContainingIgnoreCase("Snake").get(0);
        }
        
        // Pothos
        if (speciesRepository.findByNameContainingIgnoreCase("Pothos").isEmpty()) {
            species[2] = new Species();
            species[2].setName("Golden Pothos");
            species[2].setCareInstructions("Bright indirect light, water when soil is dry");
            species[2].setWaterFrequencyDays(5);
            species[2].setLightRequirement("Bright Indirect");
            species[2] = speciesRepository.save(species[2]);
        } else {
            species[2] = speciesRepository.findByNameContainingIgnoreCase("Pothos").get(0);
        }
        
        // Peace Lily
        if (speciesRepository.findByNameContainingIgnoreCase("Peace").isEmpty()) {
            species[3] = new Species();
            species[3].setName("Peace Lily");
            species[3].setCareInstructions("Medium light, keep soil moist but not soggy");
            species[3].setWaterFrequencyDays(4);
            species[3].setLightRequirement("Medium");
            species[3] = speciesRepository.save(species[3]);
        } else {
            species[3] = speciesRepository.findByNameContainingIgnoreCase("Peace").get(0);
        }
        
        // Fiddle Leaf Fig
        if (speciesRepository.findByNameContainingIgnoreCase("Fiddle").isEmpty()) {
            species[4] = new Species();
            species[4].setName("Fiddle Leaf Fig");
            species[4].setCareInstructions("Bright indirect light, water weekly");
            species[4].setWaterFrequencyDays(7);
            species[4].setLightRequirement("Bright Indirect");
            species[4] = speciesRepository.save(species[4]);
        } else {
            species[4] = speciesRepository.findByNameContainingIgnoreCase("Fiddle").get(0);
        }
        
        // ZZ Plant
        if (speciesRepository.findByNameContainingIgnoreCase("ZZ").isEmpty()) {
            species[5] = new Species();
            species[5].setName("ZZ Plant");
            species[5].setCareInstructions("Low light tolerant, water every 2-3 weeks");
            species[5].setWaterFrequencyDays(18);
            species[5].setLightRequirement("Low to Medium");
            species[5] = speciesRepository.save(species[5]);
        } else {
            species[5] = speciesRepository.findByNameContainingIgnoreCase("ZZ").get(0);
        }
        
        return species;
    }
}