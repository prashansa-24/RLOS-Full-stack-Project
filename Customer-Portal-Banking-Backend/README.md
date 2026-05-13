# Customer Portal Banking — Backend

A Spring Boot REST API that handles loan application data for the Customer Portal Banking frontend.

## Tech Stack

| Technology | Version |
|---|---|
| Java | 8 |
| Spring Boot | 2.7.4 |
| Spring Data JPA | — |
| Spring WebFlux | — |
| Microsoft SQL Server | — |
| Maven | — |
| Packaging | WAR |

## Project Structure

```
src/main/java/com/CustomerPortalBanking/Backend/
├── BackendApplication.java      # Application entry point
├── ServletInitializer.java      # WAR deployment initializer
├── config/
│   └── CorsConfig.java          # Global CORS configuration
├── controller/
│   ├── KycController.java       # KYC details endpoints
│   ├── EmploymentController.java # Employment details endpoints
│   └── LoanController.java      # Loan requirements endpoints
├── entity/
│   ├── KycDetails.java
│   ├── EmploymentDetails.java
│   ├── LoanRequirements.java
│   └── ResponseData.java        # Unified API response wrapper
├── repository/                  # Spring Data JPA repositories
├── service/                     # Business logic layer
└── exception/
    ├── CustomException.java
    └── ErrorResponse.java
```

## REST API Endpoints

All endpoints are prefixed with `/api/dashboard`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/dashboard/KycDetails` | Save customer personal & KYC information |
| POST | `/api/dashboard/employment` | Save employment & financial information |
| POST | `/api/dashboard/LoanDetails` | Save loan requirements |

All responses use the `ResponseData<T>` wrapper:

```json
{
  "status": 200,
  "message": "Successfully Added the data to DB",
  "data": { ... }
}
```

## Configuration

Edit `src/main/resources/application.properties`:

```properties
# Database
spring.datasource.url=jdbc:sqlserver://<HOST>:1433;databaseName=LMS_DEMO;encrypt=true;trustServerCertificate=true
spring.datasource.username=<USERNAME>
spring.datasource.password=<PASSWORD>
spring.datasource.driver-class-name=com.microsoft.sqlserver.jdbc.SQLServerDriver

# Hibernate
spring.jpa.database-platform=org.hibernate.dialect.SQLServerDialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

> **Security notice:** Do not commit real credentials to version control. Use environment variables or a secrets manager in production.

## CORS

CORS is globally configured to accept requests from any origin during development:

```java
registry.addMapping("/**")
        .allowedOrigins("*")
        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
        .allowedHeaders("*");
```

Restrict `allowedOrigins` to the deployed frontend URL in production.

## Getting Started

### Prerequisites

- Java 8 JDK
- Maven 3.6+
- Microsoft SQL Server instance with database `LMS_DEMO`

### Run Locally (embedded Tomcat)

```bash
./mvnw spring-boot:run
```

The server starts at `http://localhost:8080`.

### Build WAR for Deployment

```bash
./mvnw clean package
```

The WAR file is generated at `target/Backend-0.0.1-SNAPSHOT.war`.

### Run Tests

```bash
./mvnw test
```

## Database

The application connects to a **Microsoft SQL Server** database named `LMS_DEMO`. Hibernate is configured with `ddl-auto=update`, so tables are created/updated automatically on startup.

Tables managed:
- `kyc_details`
- `employment_details`
- `loan_requirements`
