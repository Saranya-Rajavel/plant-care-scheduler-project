# 🌱 Plant Care Scheduler - Complete Implementation

## Project Overview
A comprehensive full-stack Plant Care Management System built with Spring Boot 3.x and React.js, featuring JWT authentication, role-based access control, and complete plant care management capabilities.

## 🏗️ Architecture Implemented

### Backend (Spring Boot 3.x)
- **JWT Authentication & Authorization** with role-based access control
- **RESTful API** with comprehensive endpoints
- **JPA/Hibernate** with H2 database
- **Spring Security** with custom filters
- **Global Exception Handling**
- **Data Initialization** with sample data

### Frontend (React.js)
- **React Router** for navigation
- **Context API** for state management
- **Axios** for API communication
- **JWT Token Management** with interceptors
- **Protected Routes** with role-based access

## 🔐 Security Implementation

### JWT Configuration
- **Secret Key**: PlantCareSchedulerSecretKey2024ForJWTTokenGeneration
- **Token Expiration**: 24 hours (86400000ms)
- **Refresh Token**: 7 days (604800000ms)
- **CORS**: Configured for localhost:8081

### Role-Based Access Control
- **PLANT_OWNER**: Basic plant management, care scheduling
- **SPECIALIST**: Consultation management, expert services
- **ADMIN**: Full system access, user management

## 📊 Database Schema

### Core Entities
1. **Users** - User accounts with roles and premium status
2. **Species** - Plant species database with care requirements
3. **Plants** - Individual plant instances with health tracking
4. **CareTask** - Scheduled care activities with priorities
5. **Consultation** - Specialist consultation sessions

### Key Features
- **Health Status Tracking**: HEALTHY, NEEDS_ATTENTION, SICK, RECOVERING
- **Task Management**: WATERING, FERTILIZING, PRUNING, REPOTTING, PEST_CHECK
- **Priority System**: LOW, MEDIUM, HIGH, URGENT
- **Consultation Status**: REQUESTED, ACCEPTED, SCHEDULED, COMPLETED, CANCELLED

## 🚀 API Endpoints

### Authentication
- `POST /api/auth/login` - User login with JWT token
- `POST /api/auth/register` - User registration

### Plant Management
- `GET /api/plants` - Get user plants with pagination and filtering
- `POST /api/plants` - Add new plant
- `PUT /api/plants/{id}` - Update plant
- `DELETE /api/plants/{id}` - Delete plant
- `GET /api/plants/stats` - Plant statistics

### Care Tasks
- `GET /api/tasks` - Get user tasks
- `GET /api/tasks/upcoming` - Upcoming tasks
- `PUT /api/tasks/{id}/complete` - Complete task
- `GET /api/tasks/plant/{plantId}` - Plant-specific tasks

### Species Database
- `GET /api/species` - Get all species
- `GET /api/species/{id}` - Get species by ID
- `GET /api/species/search` - Search species

### Consultations (Premium Feature)
- `POST /api/consultations/request` - Request consultation
- `GET /api/consultations/my-requests` - User consultations
- `GET /api/consultations/specialist` - Specialist consultations
- `PUT /api/consultations/{id}/accept` - Accept consultation

## 🎯 Key Features Implemented

### 1. Complete Authentication System
- JWT token generation and validation
- Password encryption with BCrypt
- Automatic token refresh handling
- Role-based route protection

### 2. Plant Management
- CRUD operations for plants
- Species database integration
- Health status tracking
- Image upload support
- Search and filtering capabilities
- Pagination for large datasets

### 3. Care Scheduling
- Automated task generation
- Priority-based task management
- Task completion tracking
- Overdue task identification
- Calendar integration ready

### 4. Specialist Services
- Premium feature access control
- Consultation request system
- Specialist acceptance workflow
- Client-specialist communication

### 5. Dashboard Analytics
- Plant health statistics
- Task completion metrics
- Upcoming care reminders
- Premium feature indicators

## 🔧 Configuration Files

### Application Properties
```properties
# Database Configuration
spring.datasource.url=jdbc:h2:mem:plantcaredb
spring.jpa.hibernate.ddl-auto=update

# JWT Configuration
jwt.secret=PlantCareSchedulerSecretKey2024ForJWTTokenGeneration
jwt.expiration=86400000
jwt.refresh.expiration=604800000

# CORS Configuration
cors.allowed.origins=http://localhost:8081
cors.allow.credentials=true
```

### Security Configuration
- JWT authentication filter
- Role-based method security
- CORS configuration
- Password encoding
- Session management (stateless)

## 👥 Demo Accounts

### Admin Account
- **Email**: admin@plantcare.com
- **Password**: admin123
- **Role**: ADMIN
- **Premium**: Yes

### Plant Owner Account
- **Email**: owner@plantcare.com
- **Password**: owner123
- **Role**: PLANT_OWNER
- **Premium**: Yes

### Specialist Account
- **Email**: specialist@plantcare.com
- **Password**: specialist123
- **Role**: SPECIALIST
- **Premium**: Yes

## 🌟 Advanced Features

### 1. Data Initialization
- Automatic sample data creation
- Pre-loaded plant species database
- Demo plants and care tasks
- User accounts with different roles

### 2. Error Handling
- Global exception handler
- Validation error responses
- Authentication error handling
- User-friendly error messages

### 3. Security Features
- JWT token validation
- Role-based access control
- CORS protection
- SQL injection prevention
- XSS protection

### 4. Performance Optimizations
- Pagination for large datasets
- Lazy loading relationships
- Efficient database queries
- Optimized API responses

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Node.js 16+
- Maven 3.6+

### Quick Start
1. **Start Backend**:
   ```bash
   cd springapp
   ./mvnw spring-boot:run
   ```

2. **Start Frontend**:
   ```bash
   cd reactapp
   npm start
   ```

3. **Access Application**:
   - Frontend: http://localhost:8081
   - Backend API: http://localhost:8080
   - H2 Console: http://localhost:8080/h2-console

## 📈 Project Status
✅ **COMPLETE** - Full-stack Plant Care Scheduler with JWT authentication, role-based access control, and comprehensive plant management features.

### Implemented Components
- ✅ JWT Authentication & Authorization
- ✅ User Management with Roles
- ✅ Plant CRUD Operations
- ✅ Species Database
- ✅ Care Task Management
- ✅ Specialist Consultations
- ✅ Dashboard Analytics
- ✅ Global Exception Handling
- ✅ Data Initialization
- ✅ React Frontend with Protected Routes
- ✅ API Integration with Axios
- ✅ Context-based State Management

## 🔮 Future Enhancements
- IoT sensor integration
- Real-time notifications
- Advanced analytics
- Mobile app development
- Weather API integration
- Community features

---

**Built with ❤️ for plant enthusiasts and care specialists**