#!/bin/bash

echo "Setting up Plant Care Scheduler..."

# Install frontend dependencies
echo "Installing frontend dependencies..."
cd reactapp
npm install

echo "Setup complete!"
echo ""
echo "To start the application:"
echo "1. Backend: cd springapp && ./mvnw spring-boot:run"
echo "2. Frontend: cd reactapp && npm start"
echo ""
echo "Access the application at http://localhost:8081"
