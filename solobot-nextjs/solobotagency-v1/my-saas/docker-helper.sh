#!/bin/bash
# Docker helper script for My SaaS

if [ "$1" == "up" ]; then
    echo "🚀 Starting all services..."
    docker-compose up -d
    echo "✅ Services started"
    echo ""
    echo "Services running:"
    echo "  - Frontend:    http://localhost:3000"
    echo "  - Backend:     http://localhost:3001"
    echo "  - pgAdmin:     http://localhost:5050"
    echo "  - PostgreSQL:  localhost:5432"

elif [ "$1" == "down" ]; then
    echo "🛑 Stopping all services..."
    docker-compose down
    echo "✅ Services stopped"

elif [ "$1" == "logs" ]; then
    echo "📋 Showing logs (Ctrl+C to exit)..."
    docker-compose logs -f

elif [ "$1" == "logs:backend" ]; then
    docker-compose logs -f backend

elif [ "$1" == "logs:frontend" ]; then
    docker-compose logs -f frontend

elif [ "$1" == "logs:db" ]; then
    docker-compose logs -f postgres

elif [ "$1" == "restart" ]; then
    echo "🔄 Restarting services..."
    docker-compose restart
    echo "✅ Services restarted"

elif [ "$1" == "ps" ]; then
    echo "📊 Service Status:"
    docker-compose ps

elif [ "$1" == "shell:backend" ]; then
    docker-compose exec backend sh

elif [ "$1" == "shell:frontend" ]; then
    docker-compose exec frontend sh

elif [ "$1" == "shell:db" ]; then
    docker-compose exec postgres psql -U saasuser -d saasdb

elif [ "$1" == "prune" ]; then
    echo "🧹 Cleaning up Docker resources..."
    docker-compose down -v
    docker system prune -f
    echo "✅ Cleanup complete"

else
    echo "Docker Helper for My SaaS"
    echo "=========================="
    echo ""
    echo "Usage: ./docker-helper.sh <command>"
    echo ""
    echo "Commands:"
    echo "  up                  Start all services"
    echo "  down                Stop all services"
    echo "  restart             Restart all services"
    echo "  ps                  Show service status"
    echo "  logs                View all service logs"
    echo "  logs:backend        View backend logs"
    echo "  logs:frontend       View frontend logs"
    echo "  logs:db             View database logs"
    echo "  shell:backend       Access backend container"
    echo "  shell:frontend      Access frontend container"
    echo "  shell:db            Connect to database"
    echo "  prune               Remove all containers and volumes"
    echo ""
    echo "Examples:"
    echo "  ./docker-helper.sh up"
    echo "  ./docker-helper.sh logs:backend"
    echo "  ./docker-helper.sh shell:db"
fi
