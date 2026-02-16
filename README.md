# Plant Care Scheduler - Complete Full-Stack Application

A comprehensive plant care management system with role-based access control, real-time notifications, and premium features.

## 🌟 Features

### 🔐 Authentication & Authorization
- JWT-based authentication
- Role-based access control (Plant Owner, Specialist, Admin)
- Secure password encryption
- Automatic token refresh

### 🌿 Plant Management (Plant Owners)
- **Complete CRUD Operations**: Add, view, edit, delete plants
- **Species Database**: Pre-loaded plant species with care instructions
- **Health Tracking**: Monitor plant health status
- **Image Upload**: Plant photos with database storage
- **Search & Filter**: Real-time search and filtering by health, location, species
- **Pagination**: Efficient data loading with 10 plants per page

### 📅 Care Scheduling
- **Automated Task Generation**: Based on species requirements
- **Calendar Integration**: Visual task scheduling
- **Task Completion**: Mark tasks as complete with timestamps
- **Overdue Notifications**: Automatic alerts for missed care
- **Priority System**: High, medium, low priority tasks

### 👨‍🌾 Specialist Services (Premium Feature)
- **Expert Consultation**: Book appointments with plant specialists
- **Consultation Management**: Accept, schedule, complete consultations
- **Professional Recommendations**: Specialist notes and advice
- **Fee Management**: Consultation pricing system

### 👨‍💼 Admin Dashboard
- **User Management**: Activate/deactivate users, role management
- **System Analytics**: Platform usage metrics
- **Premium Upgrades**: Manage user premium status
- **Specialist Oversight**: Monitor specialist activities

### 📊 Analytics & Insights (Premium Feature)
- **Growth Tracking**: Plant health over time
- **Care Effectiveness**: Success rate of care routines
- **Personalized Recommendations**: AI-driven care suggestions

## 🏗️ Technical Architecture

### Backend (Spring Boot 3.x)
- **Framework**: Spring Boot 3.1.0 with Java 17
- **Security**: Spring Security with JWT authentication
- **Database**: MySQL with JPA/Hibernate
- **API**: RESTful APIs with proper HTTP status codes
- **Validation**: Bean validation with custom error handling
- **CORS**: Configured for frontend integration

### Frontend (React.js)
- **Framework**: React 18 with functional components
- **UI Library**: Material-UI (MUI) for professional design
- **Routing**: React Router v6 with protected routes
- **State Management**: Context API for authentication
- **HTTP Client**: Axios with interceptors for JWT
- **Forms**: Controlled components with validation

### Database Schema
```sql
Users (id, email, password, firstName, lastName, role, isPremium, isActive, createdDate)
Plants (id, name, species_id, healthStatus, location, notes, imageUrl, owner_id, createdDate)
Species (id, name, careInstructions, waterFrequencyDays, lightRequirement)
CareTasks (id, plant_id, taskType, scheduledDate, status, priority, notes)
Consultations (id, specialist_id, client_id, plant_id, status, notes, scheduledDate)
```

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 16+
- MySQL 8.0+
- Maven 3.6+

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd plant-care-scheduler
```

2. **Setup MySQL Database**
```sql
CREATE DATABASE plantcare;
CREATE USER 'root'@'localhost' IDENTIFIED BY 'examly';
GRANT ALL PRIVILEGES ON plantcare.* TO 'root'@'localhost';
```

3. **Run setup script**
```bash
chmod +x setup.sh
./setup.sh
```

4. **Start the application**

Backend (Terminal 1):
```bash
cd springapp
./mvnw spring-boot:run
```

Frontend (Terminal 2):
```bash
cd reactapp
npm start
```

### Access the Application
- **Frontend**: http://localhost:8081
- **Backend API**: http://localhost:8080
- **API Documentation**: http://localhost:8080/swagger-ui.html

## 👥 User Roles & Demo Accounts

### Plant Owner
- **Features**: Plant management, care scheduling, basic analytics
- **Premium**: Specialist consultations, advanced analytics

### Plant Care Specialist
- **Features**: Consultation management, client plant access
- **Responsibilities**: Provide expert advice, manage appointments

### System Administrator
- **Features**: Full system access, user management, analytics
- **Responsibilities**: Platform oversight, user support

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Plants
- `GET /api/plants` - Get user plants
- `POST /api/plants` - Add new plant
- `PUT /api/plants/{id}` - Update plant
- `DELETE /api/plants/{id}` - Delete plant
- `GET /api/plants/search` - Search plants
- `GET /api/plants/stats` - Plant statistics

### Care Tasks
- `GET /api/tasks` - Get user tasks
- `GET /api/tasks/upcoming` - Upcoming tasks
- `PUT /api/tasks/{id}/complete` - Complete task

### Consultations
- `POST /api/consultations/request` - Request consultation
- `GET /api/consultations/my-requests` - User consultations
- `PUT /api/consultations/{id}/accept` - Accept consultation (Specialist)

## 🎯 Key Features Demonstration

### Complete Data Flow
1. **User Registration** → Database save → JWT token → Dashboard redirect
2. **Add Plant** → Species selection → Database save → Automatic task generation
3. **Care Tasks** → Calendar display → Mark complete → Update plant status
4. **Search Plants** → Real-time filtering → Paginated results
5. **Specialist Consultation** → Request → Accept → Schedule → Complete

### Security Implementation
- JWT tokens in Authorization headers
- Role-based route protection
- API endpoint security with @PreAuthorize
- Password encryption with BCrypt
- CORS configuration for cross-origin requests

### Error Handling
- Global exception handling
- User-friendly error messages
- Loading states during API calls
- Form validation with real-time feedback

## 📱 Responsive Design
- Mobile-first approach
- Material-UI responsive components
- Optimized for tablets and desktops
- Touch-friendly interface

## 🔒 Security Features
- JWT token expiration handling
- Automatic logout on token expiry
- Protected routes with role checking
- SQL injection prevention with JPA
- XSS protection with input validation

## 📈 Performance Optimizations
- Database query optimization
- Pagination for large datasets
- Lazy loading of components
- Efficient state management
- Optimized bundle size

## 🧪 Testing
- Backend unit tests with JUnit
- Frontend component tests with Jest
- API integration tests
- End-to-end testing scenarios

## 🚀 Production Deployment
- Environment-specific configurations
- Docker containerization ready
- CI/CD pipeline compatible
- Database migration scripts
- Monitoring and logging setup

## 📞 Support
For technical support or feature requests, please contact the development team.

---

**Built with ❤️ for plant enthusiasts and care specialists**