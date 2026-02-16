# Plant Care Scheduler - API Documentation

## Base URL
```
http://localhost:8080/api
```

## Authentication
All protected endpoints require JWT token in Authorization header:
```
Authorization: Bearer <token>
```

## Authentication Endpoints

### Register User
- **POST** `/auth/register`
- **Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "PLANT_OWNER"
}
```
- **Response:** JWT token and user details

### Login
- **POST** `/auth/login`
- **Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
- **Response:** JWT token and user details

## Plant Management Endpoints

### Get All Plants (Paginated)
- **GET** `/plants?page=0&size=10`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN

### Search Plants
- **GET** `/plants/search?query=monstera&page=0&size=10`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN

### Create Plant
- **POST** `/plants`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN
- **Body:**
```json
{
  "name": "My Monstera",
  "speciesId": 1,
  "healthStatus": "HEALTHY",
  "location": "Living Room",
  "notes": "Needs bright indirect light",
  "imageUrl": "https://example.com/image.jpg"
}
```

### Update Plant
- **PUT** `/plants/{id}`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN

### Delete Plant
- **DELETE** `/plants/{id}`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN

### Get Plant Statistics
- **GET** `/plants/stats`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN

## Species Endpoints

### Get All Species
- **GET** `/species`
- **Auth Required:** Yes

## Care Task Endpoints

### Get User Tasks
- **GET** `/tasks`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN

### Get Upcoming Tasks
- **GET** `/tasks/upcoming`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN

### Complete Task
- **PUT** `/tasks/{id}/complete`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN

## Consultation Endpoints

### Request Consultation
- **POST** `/consultations/request`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER
- **Body:**
```json
{
  "specialistId": 1,
  "plantId": 1
}
```

### Get My Consultations
- **GET** `/consultations/my-requests`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER

### Get Specialist Consultations
- **GET** `/consultations/specialist`
- **Auth Required:** Yes
- **Roles:** SPECIALIST

### Update Consultation Status
- **PUT** `/consultations/{id}/status`
- **Auth Required:** Yes
- **Roles:** SPECIALIST
- **Body:**
```json
{
  "status": "ACCEPTED",
  "notes": "Consultation notes"
}
```

## Health Record Endpoints

### Create Health Record
- **POST** `/health-records/plant/{plantId}`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, SPECIALIST, ADMIN
- **Body:**
```json
{
  "healthStatus": "PEST_INFESTATION",
  "symptoms": "Yellow leaves",
  "treatment": "Neem oil spray",
  "notes": "Monitor for 2 weeks"
}
```

### Get Plant Health History
- **GET** `/health-records/plant/{plantId}`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, SPECIALIST, ADMIN

### Update Health Record
- **PUT** `/health-records/{id}`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, SPECIALIST, ADMIN

## Environment Data Endpoints

### Record Environment Data
- **POST** `/environment/plant/{plantId}`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN
- **Body:**
```json
{
  "temperature": 22.5,
  "humidity": 65.0,
  "lightLevel": 800,
  "soilMoisture": 45.0
}
```

### Get Plant Environment Data
- **GET** `/environment/plant/{plantId}`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN

### Get Data by Date Range
- **GET** `/environment/plant/{plantId}/range?start=2024-01-01T00:00:00&end=2024-01-31T23:59:59`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN

## Notification Endpoints

### Get All Notifications
- **GET** `/notifications`
- **Auth Required:** Yes

### Get Unread Notifications
- **GET** `/notifications/unread`
- **Auth Required:** Yes

### Get Unread Count
- **GET** `/notifications/unread/count`
- **Auth Required:** Yes

### Mark as Read
- **PUT** `/notifications/{id}/read`
- **Auth Required:** Yes

## Analytics Endpoints

### Get User Analytics
- **GET** `/analytics/user`
- **Auth Required:** Yes
- **Roles:** PLANT_OWNER, ADMIN

### Get System Analytics
- **GET** `/analytics/system`
- **Auth Required:** Yes
- **Roles:** ADMIN

## Admin Endpoints

### Get All Users
- **GET** `/admin/users`
- **Auth Required:** Yes
- **Roles:** ADMIN

### Update User Status
- **PUT** `/admin/users/{id}/status`
- **Auth Required:** Yes
- **Roles:** ADMIN
- **Body:**
```json
{
  "isActive": true
}
```

### Upgrade to Premium
- **PUT** `/admin/users/{id}/premium`
- **Auth Required:** Yes
- **Roles:** ADMIN

## Error Responses

All endpoints return standard error responses:
```json
{
  "timestamp": "2024-01-01T12:00:00",
  "message": "Error description",
  "status": 400
}
```

## Status Codes
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error
