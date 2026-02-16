# Plant Care Scheduler - Deployment Guide

## Prerequisites

### Backend Requirements
- Java 17 or higher
- Maven 3.6+
- MySQL 8.0+ or H2 Database (for development)

### Frontend Requirements
- Node.js 16+
- npm 8+

## Local Development Setup

### 1. Database Setup

#### Option A: MySQL (Production)
```bash
# Start MySQL
sudo service mysql start

# Create database
mysql -u root -p
CREATE DATABASE plantcare;
GRANT ALL PRIVILEGES ON plantcare.* TO 'root'@'localhost' IDENTIFIED BY 'examly';
FLUSH PRIVILEGES;
EXIT;
```

#### Option B: H2 (Development - Already Configured)
No setup required. H2 runs in-memory.

### 2. Backend Setup

```bash
cd springapp

# Update application.properties if using MySQL
# Uncomment MySQL configuration and comment H2 configuration

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run

# Backend will start on http://localhost:8080
```

### 3. Frontend Setup

```bash
cd reactapp

# Install dependencies
npm install

# Start development server
npm start

# Frontend will start on http://localhost:8081
```

### 4. Access the Application

- Frontend: http://localhost:8081
- Backend API: http://localhost:8080/api
- H2 Console (if using H2): http://localhost:8080/h2-console

## Production Deployment

### Backend Deployment

#### 1. Build Production JAR
```bash
cd springapp
mvn clean package -DskipTests
```

#### 2. Configure Production Database
Update `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://production-host:3306/plantcare
spring.datasource.username=prod_user
spring.datasource.password=secure_password
spring.jpa.hibernate.ddl-auto=validate
```

#### 3. Run Production JAR
```bash
java -jar target/SpringBootEmp-0.0.1-SNAPSHOT.jar
```

### Frontend Deployment

#### 1. Build Production Bundle
```bash
cd reactapp
npm run build
```

#### 2. Deploy to Web Server
- Copy `build/` folder to web server (Nginx, Apache)
- Configure reverse proxy to backend API

#### Example Nginx Configuration:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        root /var/www/plantcare/build;
        try_files $uri /index.html;
    }

    location /api {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## Docker Deployment

### Backend Dockerfile
```dockerfile
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

### Frontend Dockerfile
```dockerfile
FROM node:16 AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
```

### Docker Compose
```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: examly
      MYSQL_DATABASE: plantcare
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql

  backend:
    build: ./springapp
    ports:
      - "8080:8080"
    depends_on:
      - mysql
    environment:
      SPRING_DATASOURCE_URL: jdbc:mysql://mysql:3306/plantcare
      SPRING_DATASOURCE_USERNAME: root
      SPRING_DATASOURCE_PASSWORD: examly

  frontend:
    build: ./reactapp
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mysql_data:
```

## Environment Variables

### Backend
```properties
# Database
SPRING_DATASOURCE_URL=jdbc:mysql://localhost:3306/plantcare
SPRING_DATASOURCE_USERNAME=root
SPRING_DATASOURCE_PASSWORD=examly

# JWT
APP_JWT_SECRET=your-secret-key-here
APP_JWT_EXPIRATION=86400000

# Server
SERVER_PORT=8080
```

### Frontend
Create `.env` file:
```
REACT_APP_API_URL=http://localhost:8080/api
```

## Security Considerations

1. **Change Default Credentials**
   - Update JWT secret in production
   - Use strong database passwords

2. **Enable HTTPS**
   - Use SSL certificates
   - Configure CORS properly

3. **Database Security**
   - Use connection pooling
   - Enable SSL for database connections
   - Regular backups

4. **API Security**
   - Rate limiting
   - Input validation
   - SQL injection prevention (JPA handles this)

## Monitoring and Logging

### Backend Logging
Configure `logback-spring.xml`:
```xml
<configuration>
    <appender name="FILE" class="ch.qos.logback.core.FileAppender">
        <file>logs/plantcare.log</file>
        <encoder>
            <pattern>%d{yyyy-MM-dd HH:mm:ss} - %msg%n</pattern>
        </encoder>
    </appender>
    <root level="INFO">
        <appender-ref ref="FILE" />
    </root>
</configuration>
```

### Health Check Endpoints
- Backend: http://localhost:8080/actuator/health
- Add Spring Boot Actuator dependency for monitoring

## Troubleshooting

### Common Issues

1. **Port Already in Use**
```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Kill process on port 8081
lsof -ti:8081 | xargs kill -9
```

2. **Database Connection Failed**
- Check MySQL is running
- Verify credentials
- Check firewall settings

3. **CORS Errors**
- Verify CORS configuration in SecurityConfig
- Check frontend API URL

4. **JWT Token Expired**
- Tokens expire after 24 hours by default
- User needs to login again

## Performance Optimization

1. **Database Indexing**
```sql
CREATE INDEX idx_plant_owner ON plants(owner_id);
CREATE INDEX idx_task_plant ON care_tasks(plant_id);
CREATE INDEX idx_task_date ON care_tasks(scheduled_date);
```

2. **Caching**
- Add Redis for session management
- Cache frequently accessed data

3. **Frontend Optimization**
- Enable gzip compression
- Use CDN for static assets
- Lazy load components

## Backup and Recovery

### Database Backup
```bash
# Backup
mysqldump -u root -p plantcare > backup.sql

# Restore
mysql -u root -p plantcare < backup.sql
```

### Automated Backups
```bash
# Add to crontab
0 2 * * * mysqldump -u root -pexamly plantcare > /backups/plantcare_$(date +\%Y\%m\%d).sql
```

## Scaling Considerations

1. **Horizontal Scaling**
   - Load balancer for multiple backend instances
   - Shared database or read replicas

2. **Vertical Scaling**
   - Increase server resources
   - Optimize database queries

3. **Microservices Architecture**
   - Separate services for plants, tasks, consultations
   - API Gateway for routing

## Support and Maintenance

- Regular security updates
- Database maintenance
- Log rotation
- Performance monitoring
- User feedback integration
