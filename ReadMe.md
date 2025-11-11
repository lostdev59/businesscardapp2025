# Business Card App 2025

A full-stack web application for managing and previewing digital business cards.  
Built with Angular for the frontend, .NET 8 Web API for the backend, and SQL Server as the database engine.

---

## Overview

Business Card App 2025 allows users to create, import, and preview business cards in real-time.  
It supports importing contacts from CSV or XML formats and stores data in a SQL Server database.  
Each card includes personal details such as name, title, company, phone, email, and image (optional).

---

## Architecture and Implementation

### Frontend
- Framework: Angular 16 + TypeScript
- Architecture: Modular, feature-based
- Key Modules:
  - `card-list` — displays all saved business cards
  - `card-new` — create new business cards
  - `card-preview` — live preview of the entered information
- Forms: Reactive Forms for validation (`FormBuilder`, `Validators`)
- Data Flow: `HttpClient` services with dependency injection
- SOLID Principles:
  - Single Responsibility: each component handles one clear purpose
  - Open/Closed: easily extend the card model and validations
  - Dependency Inversion: services injected via Angular’s DI container

### Backend
- Framework: ASP.NET Core 8 Web API (C#)
- Architecture: layered (Controllers → Services → Repositories)
- Database: SQL Server 2022 (local or remote)
- ORM: Entity Framework Core
- Design Principles:
  - DTOs and domain models separated
  - Dependency Injection for services and repositories
  - Configurable connection strings in `appsettings.json`

### Database
- Engine: Microsoft SQL Server
- Dump File: `db/businesscardsDB.sql`
- Schema Includes:
  - `BusinessCards` table with fields:
    - `Id` (PK, int, identity)
    - `Name`, `Title`, `Company`, `Email`, `Phone`, `ImagePath`
- Sample Data: pre-populated rows for testing

---

## Requirements

| Component   | Version / Tool      |
|------------|----------------------|
| Node.js    | 20.x or higher       |
| Angular CLI| 16.2.16 or higher    |
| .NET SDK   | 8.0                  |
| SQL Server | 2022 (or Express)    |
| SSMS       | Optional, for DB use |

---

## Setup Instructions

### 1. Clone the Repository
```bash
git clone https://github.com/lostdev59/businesscardapp2025
cd businesscardapp2025

### 2. Frontend Setup
```bash
cd frontend
npm install
ng serve
Frontend runs at: http://localhost:62219

### 3. Backend Setup
```bash
cd ../backend
dotnet restore
dotnet run
Backend runs at: http://localhost:7019

## 4. Database Setup

1. Open SQL Server Management Studio (SSMS).
2. Connect to your SQL Server instance.
3. Create a new database:
   ```sql
   CREATE DATABASE BusinessCardsDB;
4. Open and execute the seed script(db/businesscardsDb.sql)
5.Update the backend connection string in(backend/appsettings.json)

## Features

- Add and delete business cards
- Live preview of card details
- Import from CSV and XML
- SQL Server integration
- Modular Angular and .NET design
- Clean, SOLID-compliant architecture

---

## Project Structure

businesscardapp/
│
├── frontend/
│   ├── src/app/
│   │   ├── components/
│   │   │   ├── card-list/
│   │   │   ├── card-new/
│   │   │   └── card-preview/
│   │   ├── services/
│   │   └── models/
│   └── ...
│
├── backend/   
│   ├── Controllers/
│   ├── Services/
│   ├── Repositories/
│   ├── Models/
│   ├── DTOs/
│   └── appsettings.json
│
├── db/
│   └── BusinessCardsDB
│
├── README.md
└── .gitignore


## Testing

### Frontend
ng test


### Backend
dotnet test

## Troubleshooting

###SQL connection fails: ensure the SQL instance is running and the connection string is correct.

###Angular build errors: run npm install and verify TypeScript types and Angular versions.

###CORS errors: allow the frontend url in the backend CORS policy (for example, in Program.cs).



##Version

v1.0.0 – Initial Delivery (November 2025)
Includes:

Angular 16 frontend

.NET 8 backend

SQL Server database seed

Full README and setup instructions


##Author
John Haddad
johnhaddad1999@gmail.com
https://github.com/lostdev59