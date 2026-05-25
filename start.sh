#!/usr/bin/env bash
set -e

echo ""
echo "  ========================================================"
echo "    DevPath Learning Platform  |  Starting..."
echo "  ========================================================"
echo ""

# Check Docker
if ! command -v docker &>/dev/null; then
  echo "  [ERROR] Docker not found."
  echo ""
  echo "  Install Docker Desktop: https://www.docker.com/products/docker-desktop"
  echo "  Then run: ./start.sh"
  exit 1
fi

# Check Docker daemon
if ! docker info &>/dev/null; then
  echo "  [ERROR] Docker daemon is not running. Start Docker Desktop first."
  exit 1
fi

echo "  [OK] Docker is running"
echo ""
echo "  Starting services..."
echo "   * React UI        ->  http://localhost:3000"
echo "   * Spring Boot API ->  http://localhost:8080"
echo "   * Swagger UI      ->  http://localhost:8080/swagger-ui.html"
echo ""
echo "  Press Ctrl+C to stop all services."
echo ""

docker-compose up --build
