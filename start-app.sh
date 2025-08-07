#!/bin/bash

echo "Starting User CRUD Application..."
echo ""
echo "Starting JSON Server (Backend)..."
npm run server &
BACKEND_PID=$!

echo ""
echo "Starting Angular Application..."
npm start &
FRONTEND_PID=$!

echo ""
echo "Both servers are starting..."
echo "Backend will be available at: http://localhost:3000"
echo "Frontend will be available at: http://localhost:4200"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for user to stop the servers
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT
wait 