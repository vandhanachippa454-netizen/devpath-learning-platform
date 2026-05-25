# DevPath Sample API

A Spring Boot REST API for the DevPath API Lab learning module.

## Quick Start

```bash
cd spring-api
mvn spring-boot:run
```

The API starts at **http://localhost:8080**

## Endpoints

| Method | URL | Description |
|--------|-----|-------------|
| GET    | /api/health | Health check |
| GET    | /api/products | List all products |
| GET    | /api/products/{id} | Get product by ID |
| POST   | /api/products | Create new product |
| PUT    | /api/products/{id} | Update product |
| DELETE | /api/products/{id} | Delete product |
| GET    | /api/products/search | Search with filters |
| GET    | /api/products/categories | List categories |

## Swagger UI

Visit **http://localhost:8080/swagger-ui.html** for interactive API documentation.

## H2 Database Console

Visit **http://localhost:8080/h2-console** (JDBC URL: `jdbc:h2:mem:devpathdb`, user: `sa`)

## Requirements

- Java 21+
- Maven 3.8+
