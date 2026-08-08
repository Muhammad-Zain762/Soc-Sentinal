# SOC Sentinel

## 1. Overview

SOC Sentinel is a beginner-friendly Security Operations Center (SOC) platform built with a FastAPI backend and React frontend.

The project provides a practical foundation for security monitoring by collecting security logs, analyzing events through Python-based threat detection logic, generating alerts, and organizing security information through a web-based dashboard.

The project is designed to demonstrate how a small SOC platform can be structured using a real backend, database, authentication system, API layer, threat detection services, and frontend interface.

The project uses actual implemented application components and does not document fake API endpoints, fake integrations, or functionality that is not part of the implemented project.

## 2. Features

* User authentication using JWT-based authentication
* Password hashing and secure password handling
* Role-based access structure with Admin and Analyst roles
* Protected frontend routes
* FastAPI REST API
* Swagger/OpenAPI API documentation
* SQLite database
* SQLAlchemy database models and sessions
* User management model
* Security log storage
* Alert management
* Incident management
* IOC management
* Security dashboard
* Log viewing and searching
* Log severity filtering
* JSON log upload/processing
* Python-based threat detection services
* Failed-login detection
* PowerShell-related detection
* Malware keyword detection
* Brute-force detection
* React frontend
* Authentication context/state management
* Axios-based API communication
* Dashboard page
* Logs page
* Alerts page
* Incidents page
* IOCs page
* Login page
* Protected application layout
* Sidebar navigation
* Topbar/navigation interface
* Docker support
* Environment-based configuration
* Backend dependency management
* Frontend routing

## 3. Current Project Structure

The project is organized into separate backend and frontend applications.

```text
SOC-Sentinel/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/
│   │   │       └── endpoints/
│   │   │
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── logging.py
│   │   │   └── security.py
│   │   │
│   │   ├── db/
│   │   │   ├── base.py
│   │   │   └── session.py
│   │   │
│   │   ├── models/
│   │   │
│   │   ├── schemas/
│   │   │
│   │   ├── services/
│   │   │
│   │   └── main.py
│   │
│   ├── tests/
│   ├── .env.example
│   ├── .gitignore
│   ├── Dockerfile
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout/
│   │   │   ├── Sidebar/
│   │   │   └── Topbar/
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext
│   │   │
│   │   ├── pages/
│   │   │   ├── Dashboard/
│   │   │   ├── Logs/
│   │   │   ├── Alerts/
│   │   │   ├── Incidents/
│   │   │   ├── IOCs/
│   │   │   └── Login/
│   │   │
│   │   ├── services/
│   │   │   └── API service
│   │   │
│   │   └── routing/protected-route implementation
│   │
│   └── CSS/application styling
│
├── docs/
├── screenshots/
├── .github/
├── LICENSE
├── CHANGELOG
├── CONTRIBUTING
└── SECURITY
```

Backend application code is located under `backend/app/`.

Backend project-level configuration and dependency files are located under `backend/`.

The frontend application code is located under `frontend/`.

The backend follows a separation between API endpoints, core configuration/security functionality, database functionality, models, schemas, and services.

## 4. Completed Sprints

### Sprint 1 — Project Foundation

* Established the SOC Sentinel project structure
* Separated backend and frontend applications
* Established the FastAPI backend foundation
* Established the React frontend foundation
* Added core backend configuration
* Added database session/base structure
* Added initial project configuration files

### Sprint 2 — Backend Architecture

* Added FastAPI application entry point
* Added API versioning structure
* Added API endpoint structure
* Added database models
* Added Pydantic schemas
* Added backend services
* Added security/core modules
* Added SQLite database configuration

### Sprint 3 — Authentication

* Added user authentication
* Added JWT-based authentication
* Added password hashing/security functionality
* Added protected API access
* Added Admin and Analyst role structure
* Added frontend authentication state/context
* Added protected frontend routes
* Added login interface

### Sprint 4 — Security Monitoring Data

* Added security log model and API functionality
* Added alert model and functionality
* Added incident model and functionality
* Added IOC model and functionality
* Added log processing functionality
* Added log search and severity filtering

### Sprint 5 — Threat Detection

* Added Python-based threat detection services
* Added failed-login detection
* Added PowerShell-related detection
* Added malware keyword detection
* Added brute-force detection
* Connected detection functionality with the security monitoring workflow

### Sprint 6 — Frontend SOC Interface

* Added dashboard interface
* Added logs interface
* Added alerts interface
* Added incidents interface
* Added IOCs interface
* Added application layout
* Added sidebar navigation
* Added topbar/navigation interface
* Added API service layer
* Added authentication state handling

### Sprint 7 — Development Infrastructure

* Added backend dependency configuration
* Added backend Docker configuration
* Added environment example configuration
* Established testing structure
* Established documentation and project configuration structure

## 5. Upcoming Sprints

### Sprint 8 — Testing

* Complete backend test coverage
* Test authentication
* Test API endpoints
* Test database operations
* Test threat detection logic
* Test frontend application behavior
* Run the complete test suite together after implementation is complete

### Sprint 9 — Frontend Configuration Completion

* Complete frontend package configuration
* Complete frontend build configuration
* Verify frontend production build
* Verify frontend/backend communication

### Sprint 10 — Deployment Configuration

* Complete Docker-based development/deployment configuration
* Complete docker-compose configuration
* Verify environment configuration
* Verify backend and frontend startup workflow

### Sprint 11 — Documentation

* Complete project documentation
* Document actual API routes
* Document authentication behavior
* Document database structure
* Document development workflow
* Add verified screenshots where available
* Complete contributor and security documentation

### Sprint 12 — Final Validation

* Validate backend functionality
* Validate frontend functionality
* Validate API routes
* Validate authentication
* Validate database configuration
* Validate threat detection
* Validate Docker configuration
* Validate tests
* Validate documentation against the actual implementation

## 6. Technologies

### Backend

* Python
* FastAPI
* Pydantic
* SQLAlchemy
* SQLite
* JWT authentication
* Password hashing
* Uvicorn

### Frontend

* React
* React Router
* Axios
* JavaScript
* CSS

### Development and Infrastructure

* Docker
* Dockerfile
* Environment configuration
* Git
* GitHub configuration

## 7. Upcoming

* Complete remaining frontend configuration
* Complete Docker Compose configuration
* Expand automated testing
* Improve documentation
* Validate all implemented API routes
* Validate complete frontend/backend integration
* Improve SOC monitoring workflow
* Continue expanding threat detection capabilities
* Continue improving the project for portfolio and learning purposes

## 8. Learning Objectives

SOC Sentinel is intended to provide practical learning experience in:

* FastAPI application development
* REST API development
* React application development
* Frontend/backend integration
* JWT authentication
* Password security
* Role-based authorization
* SQLAlchemy database integration
* SQLite database usage
* Pydantic schemas
* API architecture
* Service-layer architecture
* Threat detection logic
* Security log analysis
* Alert generation
* Incident management
* IOC management
* Docker
* Environment configuration
* Automated testing
* Git and GitHub project organization
* Security-focused application development

## 9. Architecture

SOC Sentinel follows a frontend/backend architecture.

```text
                    SOC Sentinel
                         │
             ┌───────────┴───────────┐
             │                       │
        React Frontend          FastAPI Backend
             │                       │
       React Router             API v1 Routes
             │                       │
      Auth Context              Authentication
             │                       │
       API Service              Pydantic Schemas
             │                       │
             └───────────┬───────────┘
                         │
                    Service Layer
                         │
                Threat Detection
                         │
                  SQLAlchemy ORM
                         │
                    SQLite DB
```

### Backend Architecture

The backend separates responsibilities into:

* API routes
* Core configuration
* Security
* Database configuration
* Database models
* Pydantic schemas
* Services
* Threat detection logic

The FastAPI application exposes the backend API through versioned API routes.

Authentication and security functionality is handled through the backend security layer.

Database access is handled through the database session and model layers.

Threat detection is handled through backend services rather than placing all detection logic directly inside API routes.

### Frontend Architecture

The React frontend is organized around:

* Pages
* Reusable components
* Layout
* Authentication context
* Protected routes
* API services
* Application styling

The frontend communicates with the backend through the API service layer.

Authentication state is maintained through the frontend authentication context and protected routes prevent unauthorized access to application pages.

## 10. Development Workflow

1. Create and configure the project environment.
2. Configure backend environment variables.
3. Install backend dependencies.
4. Start the FastAPI backend.
5. Start the React frontend.
6. Authenticate through the login interface.
7. Use the dashboard and SOC pages.
8. Send requests through the frontend API service.
9. Store and retrieve security data through the backend.
10. Process security logs.
11. Run threat detection logic.
12. Review generated security information through alerts/incidents/IOCs.
13. Develop and validate backend functionality.
14. Develop and validate frontend functionality.
15. Run the complete test suite after implementation is complete.
16. Validate the final application against the actual source code and configuration.

Backend development can be started from the `backend` directory with:

```bash
cd backend
uvicorn app.main:app --reload
```

## 11. Project Status

The core SOC Sentinel architecture and major application components have been established.

### Implemented

* FastAPI backend foundation
* React frontend foundation
* API v1 structure
* JWT authentication
* Password security
* Admin/Analyst role structure
* SQLite database
* SQLAlchemy database layer
* User model
* Log model
* Alert model
* Incident model
* IOC model
* Pydantic schemas
* Backend services
* Threat detection logic
* Security log processing
* Dashboard
* Logs page
* Alerts page
* Incidents page
* IOCs page
* Login page
* Authentication context
* Protected routes
* Axios API service
* Dockerfile
* Backend requirements
* Environment example configuration

### Remaining

* Complete frontend configuration
* Complete Docker Compose configuration
* Complete automated tests
* Complete final documentation
* Final integration validation
* Final security validation

## 12. Roadmap

```text
Project Foundation
        │
        ▼
Backend Architecture
        │
        ▼
Authentication
        │
        ▼
Security Data Management
        │
        ▼
Threat Detection
        │
        ▼
SOC Frontend
        │
        ▼
Testing
        │
        ▼
Docker & Deployment
        │
        ▼
Documentation
        │
        ▼
Final Validation
```

### Future Direction

The project roadmap focuses on progressively improving the existing SOC platform without introducing undocumented or fake functionality.

Future development should build on the existing architecture, database models, API layer, frontend components, authentication implementation, and threat detection services.

## 13. Project Vision

The vision of SOC Sentinel is to provide a practical and understandable SOC platform that demonstrates how security monitoring software can be designed from the ground up.

The project aims to remain approachable for beginners while maintaining a professional architecture that demonstrates real-world concepts such as:

* Authentication
* Authorization
* Security monitoring
* Threat detection
* Log analysis
* Alerts
* Incidents
* IOCs
* API development
* Database management
* Frontend/backend integration
* Testing
* Containerization
* Security-focused development

The project should grow through real implemented functionality rather than placeholder functionality or undocumented integrations.

## 14. Feedback

Feedback should focus on:

* Application functionality
* Security improvements
* API design
* Frontend usability
* Threat detection accuracy
* Code quality
* Architecture
* Documentation
* Testing
* Developer experience

Issues and suggestions should describe the actual behavior of the project so they can be reproduced, reviewed, and implemented accurately.

## 15. Author

Muhammad Zain

Cybersecurity Enthusiast

Skills:

Cybersecurity
Ethical Hacking
Network Security
GitHub:

Muhammad-Zain762

LinkedIn:

https://www.linkedin.com/in/muhammad-zain-2aa118415

## 16. Installation

### Prerequisites

The project requires:

* Python
* Node.js
* npm
* Git
* Docker for container-based development

### Environment Variables

Backend environment configuration is managed through environment variables.

The project includes a backend `.env.example` file that should be used as the reference for required environment configuration.

Do not commit real secrets, credentials, private keys, or production environment values to Git.

### API Documentation

The backend is built with FastAPI and provides OpenAPI-based API documentation.

When the backend is running, the API documentation is available through the FastAPI application documentation interface.

The documented routes must always correspond to the actual implemented API routes.

No fake API endpoints should be documented.

### Testing

Testing is part of the project roadmap and is intended to validate:

* Authentication
* API routes
* Database operations
* Pydantic validation
* Backend services
* Threat detection logic
* Frontend behavior
* Application integration

The complete test suite should be executed after the implementation work is complete.

### Security

SOC Sentinel includes security-related functionality such as:

* JWT authentication
* Password hashing
* Protected API access
* Protected frontend routes
* Role-based access structure
* Environment-based configuration

Security-sensitive values must not be committed to source control.

Security issues should be reported responsibly and should include enough information to reproduce the issue without exposing sensitive credentials or secrets.

### License

The project's license is defined by the repository's `LICENSE` file.

The `LICENSE` file is the authoritative source for the project's licensing terms.

### Contributing

Contributions should follow the project's existing architecture and development workflow.

Contributors should:

1. Understand the existing implementation before making changes.
2. Avoid introducing fake endpoints or undocumented functionality.
3. Keep backend and frontend responsibilities separated.
4. Follow the existing project structure.
5. Update documentation when implemented functionality changes.
6. Add or update tests for changed functionality.
7. Avoid committing secrets or environment credentials.
8. Validate changes before submitting them.

Additional contribution guidance is maintained in the project's `CONTRIBUTING` documentation.

### Screenshots

Project screenshots are maintained in the project's screenshots directory when available.

Screenshots should represent the actual implemented application and should not be used to document functionality that does not exist in the source code.

### FAQ

**What is SOC Sentinel?**

SOC Sentinel is a security monitoring platform built with FastAPI and React.

**What backend framework does it use?**

The backend uses FastAPI.

**What frontend technology does it use?**

The frontend uses React.

**What database does it use?**

The current database configuration uses SQLite.

**Does the project use authentication?**

Yes. The project implements JWT-based authentication with password security and role-based access structure.

**Does the project have threat detection?**

Yes. The backend contains Python-based threat detection services covering implemented detection cases such as failed logins, PowerShell-related activity, malware keywords, and brute-force behavior.

**Does the project use fake API endpoints?**

No. API documentation should describe only endpoints that are actually implemented.

**Is Docker supported?**

Backend Docker configuration is included, while Docker Compose configuration is part of the remaining project work.

### Support

For project support, report reproducible problems through the project's issue and contribution process.

Support requests should include:

* The problem encountered
* The relevant application area
* Steps to reproduce
* Expected behavior
* Actual behavior
* Relevant error information

Do not include passwords, tokens, private keys, or other sensitive credentials in support requests.

### Acknowledgements

SOC Sentinel uses the technologies and open-source ecosystem that make its backend, frontend, database, authentication, API, and development workflow possible.

The project's implementation and documentation should always reflect the actual technologies and dependencies present in the repository.

### Table of Contents

* [Overview](#1-overview)
* [Features](#2-features)
* [Current Project Structure](#3-current-project-structure)
* [Completed Sprints](#4-completed-sprints)
* [Upcoming Sprints](#5-upcoming-sprints)
* [Technologies](#6-technologies)
* [Upcoming](#7-upcoming)
* [Learning Objectives](#8-learning-objectives)
* [Architecture](#9-architecture)
* [Development Workflow](#10-development-workflow)
* [Project Status](#11-project-status)
* [Roadmap](#12-roadmap)
* [Project Vision](#13-project-vision)
* [Feedback](#14-feedback)
* [Author](#15-author)
* [Installation](#16-installation)

  * [Prerequisites](#prerequisites)
  * [Environment Variables](#environment-variables)
  * [API Documentation](#api-documentation)
  * [Testing](#testing)
  * [Security](#security)
  * [License](#license)
  * [Contributing](#contributing)
  * [Screenshots](#screenshots)
  * [FAQ](#faq)
  * [Support](#support)
  * [Acknowledgements](#acknowledgements)
  * [Table of Contents](#table-of-contents)
* [WRITING STYLE](#17-writing-style)
* [ACCURACY VALIDATION](#18-accuracy-validation)

## 17. WRITING STYLE

This README must remain:

* Clear
* Professional
* Beginner-friendly
* Technically accurate
* Consistent with the actual implementation
* Free from fake API endpoints
* Free from fake integrations
* Free from undocumented functionality
* Free from invented project components
* Structured according to the defined README section order

Technical descriptions must describe the actual project rather than an imagined future implementation.

Completed functionality must be distinguished from planned functionality.

Future functionality must not be presented as already implemented.

API routes, authentication behavior, database models, services, frontend pages, dependencies, Docker configuration, tests, and documentation must be described according to the repository's actual contents.

## 18. ACCURACY VALIDATION

Before considering this README final, the documentation must be validated against the actual repository.

The following must be inspected and matched with the documentation:

1. Complete project directory structure
2. Backend source code
3. Frontend source code
4. API routes
5. Authentication implementation
6. Database models
7. Database configuration
8. Pydantic schemas
9. Backend services
10. Threat detection logic
11. Frontend components
12. Frontend pages
13. API client/services
14. Authentication context/state
15. `package.json`
16. Requirements/dependency files
17. Docker configuration
18. `docker-compose.yml`
19. Environment/configuration files
20. Existing documentation
21. Existing screenshots
22. Tests
23. GitHub configuration
24. `LICENSE`
25. `CHANGELOG`
26. `CONTRIBUTING`
27. `SECURITY` documentation

The README must not claim that a feature, endpoint, dependency, configuration, screenshot, test, integration, or file exists unless it is actually present in the project.

No fake API endpoint, fake implementation, fake integration, or invented project functionality should be added to the documentation.

The repository's actual source code and configuration remain the authoritative source for project functionality.
