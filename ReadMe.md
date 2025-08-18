# TaskFlow - Task Management Application

![TaskFlow Logo](public/images/logo.png)

A modern task management application built with Laravel 12 and React, designed to help individuals organize their work efficiently.

![TaskFlow Logo](public/screenshots/landing-page.png)

## Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Screenshots](#screenshots)

## Features

### Core Functionality
- 🗂️ Project and task organization
- ⏱️ Time tracking

## Technologies

### Backend (Laravel 12)
- PHP 8.4+
- Laravel 12
- MySQL
- Laravel Sanctum (authentication)

### Frontend (React)
- React 18
- TypeScript
- Tailwind CSS 4

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/CodeArchitectSam/TaskFlow.git
   cd taskflow
   ```

2. Install PHP dependencies:
   ```bash
   composer install
   ```

3. Install JavaScript dependencies:
   ```bash
   npm install
   ```

4. Create and configure `.env` file:
   ```bash
   cp .env.example .env
   ```

5. Generate application key:
   ```bash
   php artisan key:generate
   ```

6. Run database migrations:
   ```bash
   php artisan migrate --seed
   ```

## Running the Application


1. Start Laravel backend:
   ```bash
   php artisan serve
   ```

2. Start Vite dev server for React:
   ```bash
   npm run dev
   ```

3. Access the app at:
   ```
   http://localhost:8000
   ```
## Screenshots

![TaskFlow Logo](public/screenshots/Dashboard-1.png)

![TaskFlow Logo](public/screenshots/Dashboard-2.png)

![TaskFlow Logo](public/screenshots/Dashboard-3.png)

![TaskFlow Logo](public/screenshots/Projects.png)

![TaskFlow Logo](public/screenshots/Tasks%20List.png)

![TaskFlow Logo](public/screenshots/Task%20View.png)

![TaskFlow Logo](public/screenshots/Task%20Timelog.png)

![TaskFlow Logo](public/screenshots/New%20Task.png)

![TaskFlow Logo](public/screenshots/New%20Sub%20Task.png)

![TaskFlow Logo](public/screenshots/TimeLog%20Entry.png)