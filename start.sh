#!/bin/bash

echo "Starting database..."
cd backend
docker compose up -d

echo "Waiting for database to be ready..."
sleep 5

echo "Installing backend dependencies..."
npm install

echo "Running database migrations..."
npx prisma migrate deploy

echo "Seeding database..."
npx prisma db seed

echo "Starting backend..."
npm run start &

cd ../frontend

echo "Installing frontend dependencies..."
npm install

echo "Starting frontend..."
echo "n" | npx ng serve &

cd ..

echo ""
echo "App is running!"
echo "Frontend: http://localhost:4200"
echo "Backend:  http://localhost:3000"
echo "API Docs: http://localhost:3000/api"