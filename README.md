# Zowa Civil & Infrastructure

## Project Overview

**Zowa Civil & Infrastructure** is a web-based business management platform developed to support civil engineering and construction businesses by improving service accessibility, customer engagement, and the management of project quotations and service requests.

The platform provides an online presence for the company, allowing potential clients to explore available services, submit project enquiries, request quotations, and access information about the company's construction and infrastructure offerings.

The system also aims to simplify administrative processes by digitising service requests and supporting the preparation of project cost estimates and Bills of Quantities (BOQs).

## Problem Statement

During my experience working as an office administrator, I observed that many small businesses still rely heavily on manual processes when preparing and delivering quotations, invoices, and other client-related documents.

These traditional methods can be time-consuming, particularly when businesses handle multiple customer enquiries and project requests. Manually calculating project costs, preparing quotations, and communicating estimates can also increase the likelihood of administrative errors and delays.

Additionally, businesses without an effective online presence may struggle to promote their services, reach potential clients, and provide customers with convenient ways to request their services.

There is a need for a digital solution that improves customer engagement while reducing the administrative workload associated with managing construction-related enquiries and quotations.

## Proposed Solution

The Zowa Civil & Infrastructure platform provides a centralised website where customers can explore the company's services and submit project-related enquiries online.

The platform aims to digitise parts of the customer service and administrative workflow by allowing clients to request quotations and submit project requirements through an online service request system.

Using the system, administrators can manage customer enquiries, review project requirements, organise service requests, and prepare project cost estimates using a Bill of Quantities (BOQ) management module.

The platform also serves as a digital marketing tool, helping the company showcase its construction services, infrastructure projects, and available plant hire equipment.

## Key Objectives

- **Improve Business Efficiency:** Reduce reliance on manual administrative processes when managing customer enquiries and preparing quotations.
- **Digitise Customer Services:** Allow clients to submit service requests and project enquiries online.
- **Promote Business Services:** Provide an online platform for advertising construction, infrastructure, and plant hire services.
- **Simplify Cost Estimation:** Support project cost calculations and quotation preparation through BOQ management.
- **Improve Customer Communication:** Provide a more convenient way for clients to interact with the company.
- **Centralise Business Information:** Manage project records, customer requests, vehicle information, and related business data in one system.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development and user interface |
| Express.js | Backend API and server-side functionality |
| Node.js | JavaScript runtime environment |
| MySQL | Relational database management |
| phpMyAdmin | Database administration |
| HTML5 | Website structure |
| CSS3 | Website styling |
| JavaScript | Application functionality |

## System Features

- Company website and service showcase.
- User registration and authentication.
- Role-based access control.
- Customer profile management.
- Service request management.
- Project portfolio and project management.
- Bill of Quantities (BOQ) management.
- Project cost estimation and calculations.
- Plant and heavy machinery hire services.
- Vehicle and equipment management.
- Administrative dashboard.
- Centralised MySQL database.

## Installation and Setup

### Project Requirements

Before running the application, ensure that the following software is installed:

1. XAMPP (MySQL and phpMyAdmin).
2. Node.js (LTS version).
3. npm (included with Node.js).
4. Visual Studio Code or another code editor.
5. A modern web browser.

### 1. Database Installation

**Step 1: Install XAMPP**

1. Open your web browser.
2. Visit the official [Apache Friends website](https://www.apachefriends.org/).
3. Download XAMPP for your operating system.
4. Run the installer and follow the installation instructions.
5. Open the XAMPP Control Panel.
6. Start Apache and MySQL.

**Step 2: Import the Database**

1. Open your browser.
2. Navigate to `http://localhost/phpmyadmin`.
3. Create a database named:

```sql
zowa_civilworks
```

4. Select the newly created database.
5. Navigate to the Import tab.
6. Select the supplied database file:

```text
./Zowa-contruction/Database/zowa_civilworks.sql
```

7. Click Import to execute the SQL file.
8. Verify that the database tables have been created successfully.

### 2. Install Node.js

1. Visit the official [Node.js website](https://nodejs.org/).
2. Download the LTS (Long-Term Support) version.
3. Run the installer.
4. Follow the installation instructions.
5. Open a terminal and verify the installation:

```bash
node -v
npm -v
```

### 3. Run the Backend (Server)

1. Open the project folder in Visual Studio Code.
2. Open a terminal.
3. Navigate to the `Server` directory.
4. Install the required dependencies:

```bash
npm install
```

5. Start the backend development server:

```bash
npm run dev
```

The backend API will be available at:

`http://localhost:5000`

### 4. Run the Frontend (Client)

1. Open another terminal in Visual Studio Code.
2. Navigate to the `Client` directory.
3. Install the required dependencies:

```bash
npm install
```

4. Start the React development server:

```bash
npm run dev
```

The frontend application will be available at:

**http://localhost:5173**

## Deployment

The application consists of two main components: a React frontend and an Express backend.

### Frontend Deployment

1. Navigate to the `Client` directory.
2. Install dependencies:

```bash
npm ci
```

3. Build the production application:

```bash
npm run build
```

4. Publish the generated `dist` directory using a static hosting provider.

### Backend Deployment

1. Navigate to the `Server` directory.
2. Install dependencies:

```bash
npm ci
```

3. Start the production server:

```bash
npm start
```

4. Configure the following environment variables on your hosting provider:

```env
DB_HOST=
DB_PORT=
DB_NAME=zowa_civilworks
DB_USER=
DB_PASSWORD=
JWT_SECRET=
CLIENT_ORIGIN=
```

Ensure that `CLIENT_ORIGIN` matches the deployed frontend URL.

### Frontend Environment Configuration

Configure the following environment variable:

```env
VITE_API_URL=https://your-api-domain.com/api
```

The API URL must point to the deployed Express backend.

### Deployment Considerations

- Configure frontend route rewriting to `index.html` to support direct navigation and page refreshes.
- Ensure the frontend and backend communicate correctly.
- Configure the authentication cookie for the production environment.
- Use HTTPS for production deployments.
- Configure the production MySQL database.
- Use secure environment variables for database credentials and authentication secrets.
- Do not upload private credentials or production environment files to GitHub.

## Authentication

The application uses React, Express, and MySQL to implement user authentication and account management.

The authentication system includes:

- User registration and login.
- Password-based authentication.
- User account activation checks.
- Role-based access control.
- HTTP-only authentication cookies.
- Protected application routes.

Login checks the `u_is_active` field before issuing an HTTP-only authentication cookie.

## Administrator Login Details

The following account is provided for administrator access during development and testing:

| Field | Details |
|---|---|
| First Name | Zowa |
| Last Name | Admin |
| Email | admin@zowa.co.za |
| Password | Admin@1234 |

**Security notice:** These are development credentials. Change the password before public deployment and avoid publishing administrator credentials in a public GitHub repository.

## Screenshots

Application screenshots can be found in:

```text
./Zowa-contruction/ScreenShots
```

The screenshots demonstrate the website's interface, service offerings, project management features, BOQ functionality, and administrative dashboard.

## Project Vision

Zowa Civil & Infrastructure aims to demonstrate how digital technologies can help small construction and infrastructure businesses modernise their operations.

By combining online service promotion, customer request management, project information, and BOQ-based cost estimation, the platform seeks to reduce administrative inefficiencies and improve the overall customer experience.

**Building Infrastructure. Creating Opportunities.**
