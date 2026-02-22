# 🏥 Hospital Management System — Spring Boot

A production-ready Spring Boot REST API for managing hospital users:
**Doctors · Nurses · Employees · In-Patients · Out-Patients**

---

## 🗂️ Project Structure

```
hospital-management/
├── src/main/java/com/hospital/
│   ├── config/
│   │   ├── SecurityConfig.java          # Spring Security (HTTP Basic / JWT ready)
│   │   └── SwaggerConfig.java           # OpenAPI 3 / Swagger UI setup
│   ├── controller/
│   │   ├── DoctorController.java        # POST/GET/PUT/DELETE /doctors
│   │   ├── NurseController.java         # POST/GET/PUT/DELETE /nurses
│   │   ├── EmployeeController.java      # POST/GET/PUT/DELETE /employees
│   │   ├── InPatientController.java     # POST/GET/PUT/DELETE/PATCH /in-patients
│   │   └── OutPatientController.java    # POST/GET/PUT/DELETE /out-patients
│   ├── service/
│   │   ├── DoctorService.java           # Interface
│   │   ├── NurseService.java
│   │   ├── EmployeeService.java
│   │   ├── InPatientService.java
│   │   ├── OutPatientService.java
│   │   └── impl/                        # Implementations
│   ├── repository/                      # Spring Data JPA repositories
│   ├── model/
│   │   ├── entity/                      # JPA Entities with BaseEntity auditing
│   │   ├── dto/                         # Request/Response DTOs + ApiResponse + PagedResponse
│   │   └── enums/                       # Gender, BloodGroup, Department, PatientStatus, etc.
│   ├── mapper/                          # MapStruct mappers (compile-time safe)
│   └── exception/                       # Custom exceptions + GlobalExceptionHandler
└── src/main/resources/
    ├── application.yml
    └── db/changelog/                    # Liquibase DB migrations
```

---

## ✅ Features

| Feature | Details |
|---|---|
| **Separate APIs** | Independent REST controllers per domain |
| **CRUD** | Create, Read (by ID / code / paginated), Update, Soft-Delete |
| **Swagger UI** | OpenAPI 3 with `springdoc-openapi` |
| **Validation** | Bean Validation (`@Valid`, `@NotBlank`, `@Email`, etc.) |
| **MapStruct** | Compile-time DTO ↔ Entity mapping |
| **Liquibase** | Version-controlled DB migrations |
| **JUnit 5** | Unit tests (Mockito) + Controller tests (MockMvc) |
| **JaCoCo** | Code coverage reports for SonarQube |
| **SonarQube** | Compliant: no raw types, no duplicates, constants for strings |
| **Soft Delete** | Records deactivated (`is_active=false`) — not hard deleted |
| **Auditing** | `created_at` / `updated_at` via Spring Data `@EnableJpaAuditing` |
| **Search** | Full-text search endpoint per domain |
| **Pagination** | Paginated `GET` endpoints using `PagedResponse<T>` |
| **Discharge API** | `PATCH /in-patients/{id}/discharge` |

---

## 🚀 Getting Started

### Prerequisites
- Java 17+
- Maven 3.8+
- PostgreSQL 14+

### Database Setup
```sql
CREATE DATABASE hospital_db;
CREATE USER hospital_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE hospital_db TO hospital_user;
```

### Run the Application
```bash
# Set environment variables
export DB_USERNAME=hospital_user
export DB_PASSWORD=your_password

# Build and run
mvn clean install
mvn spring-boot:run
```

### Access Swagger UI
```
http://localhost:8080/api/swagger-ui.html
```

---

## 📡 API Endpoints

### Doctors — `/api/doctors`
| Method | Path | Description |
|--------|------|-------------|
| POST | `/doctors` | Register a new doctor |
| GET | `/doctors/{id}` | Get doctor by DB ID |
| GET | `/doctors/code/{doctorId}` | Get doctor by code (DOC-24-1000) |
| PUT | `/doctors/{id}` | Update doctor |
| DELETE | `/doctors/{id}` | Soft delete |
| GET | `/doctors?page=0&size=10` | List all (paginated) |
| GET | `/doctors/department/CARDIOLOGY` | Filter by department |
| GET | `/doctors/search?q=john` | Search by name/specialization |

### Nurses — `/api/nurses`
| Method | Path | Description |
|--------|------|-------------|
| POST | `/nurses` | Register nurse |
| GET | `/nurses/{id}` | Get by ID |
| GET | `/nurses/code/{nurseId}` | Get by code |
| PUT | `/nurses/{id}` | Update |
| DELETE | `/nurses/{id}` | Soft delete |
| GET | `/nurses?page=0&size=10` | List all |
| GET | `/nurses/department/ICU` | Filter by department |
| GET | `/nurses/search?q=mary` | Search |

### Employees — `/api/employees`
| Method | Path | Description |
|--------|------|-------------|
| POST | `/employees` | Register employee |
| GET | `/employees/{id}` | Get by ID |
| GET | `/employees/code/{empId}` | Get by code |
| PUT | `/employees/{id}` | Update |
| DELETE | `/employees/{id}` | Soft delete |
| GET | `/employees?page=0&size=10` | List all |
| GET | `/employees/department/ADMINISTRATION` | Filter by dept |
| GET | `/employees/search?q=admin` | Search |

### In-Patients — `/api/in-patients`
| Method | Path | Description |
|--------|------|-------------|
| POST | `/in-patients` | Admit patient |
| GET | `/in-patients/{id}` | Get by ID |
| GET | `/in-patients/code/{patientId}` | Get by patient code |
| PUT | `/in-patients/{id}` | Update record |
| PATCH | `/in-patients/{id}/discharge` | Discharge patient |
| DELETE | `/in-patients/{id}` | Soft delete |
| GET | `/in-patients?page=0&size=10` | List all |
| GET | `/in-patients/status/ACTIVE` | Filter by status |
| GET | `/in-patients/department/ICU` | Filter by dept |
| GET | `/in-patients/doctor/{doctorId}` | By attending doctor |
| GET | `/in-patients/search?q=alice` | Search |

### Out-Patients — `/api/out-patients`
| Method | Path | Description |
|--------|------|-------------|
| POST | `/out-patients` | Register out-patient |
| GET | `/out-patients/{id}` | Get by ID |
| GET | `/out-patients/code/{patientId}` | Get by patient code |
| PUT | `/out-patients/{id}` | Update |
| DELETE | `/out-patients/{id}` | Soft delete |
| GET | `/out-patients?page=0&size=10` | List all |
| GET | `/out-patients/status/SCHEDULED` | Filter by status |
| GET | `/out-patients/department/CARDIOLOGY` | Filter by dept |
| GET | `/out-patients/doctor/{doctorId}` | By doctor |
| GET | `/out-patients/search?q=bob` | Search |

---

## 🧪 Running Tests

```bash
# Run all tests
mvn test

# Run with coverage report
mvn verify

# View coverage report
open target/site/jacoco/index.html
```

---

## 📊 SonarQube Analysis

```bash
mvn sonar:sonar \
  -Dsonar.projectKey=hospital-management \
  -Dsonar.host.url=http://localhost:9000 \
  -Dsonar.token=your_sonar_token
```

### SonarQube Compliance Applied
- No magic strings — constants used (`DOCTOR_NOT_FOUND`, `ID_FIELD`)
- No raw types in generics
- `@Transactional(readOnly = true)` on service class, overridden for writes
- Centralized exception handling via `@RestControllerAdvice`
- MapStruct for type-safe mapping (no manual `if != null` chains)
- Lombok to eliminate boilerplate (no Sonar "complexity" warnings)
- Proper logging with SLF4J (no `System.out.println`)

---

## 🔮 Future Enhancements (Planned)
- [ ] JWT Authentication & Role-based Authorization
- [ ] Pharmacy Module
- [ ] Appointment Scheduling
- [ ] Medical Records / EHR
- [ ] Billing & Invoicing
- [ ] Docker / Kubernetes deployment files
- [ ] Integration Tests with Testcontainers (PostgreSQL)

---

## 🛠 Tech Stack

| Technology | Version |
|---|---|
| Spring Boot | 3.2.0 |
| Java | 17 |
| PostgreSQL | 14+ |
| Spring Data JPA | 3.2.0 |
| Spring Security | 6.x |
| MapStruct | 1.5.5 |
| Lombok | Latest |
| SpringDoc OpenAPI | 2.3.0 |
| Liquibase | 4.x |
| JUnit 5 | 5.x |
| Mockito | 5.x |
| JaCoCo | 0.8.11 |
