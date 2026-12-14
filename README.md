
# Meol. — Personal Portfolio

![Portfolio Preview](public/images/og-preview.png)

![Status](https://img.shields.io/badge/Status-Open%20to%20Work-brightgreen)
![Laravel](https://img.shields.io/badge/Laravel-FF2D20?logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)

## About Me

Hi, I'm Amirul Iman!

I am a Computer Science (Artificial Intelligence) graduate from the National Defence University of Malaysia (UPNM), achieving First Class Honours with a CGPA of 3.88 and receiving the Vice-Chancellor's Gold Medal Award.

I am passionate about technology, problem-solving and continuous learning, with hands-on experience in software development, artificial intelligence, machine learning, data analytics and software quality assurance.

I am currently open to full-time career opportunities where I can apply my technical knowledge, contribute to meaningful projects and grow professionally.

## About This Portfolio

Meol. is my personal portfolio website, developed to showcase my technical capabilities, academic achievements, professional experience and personal projects.

The website is built as a full-stack application using Laravel and React, combining a modern interactive frontend with a functional backend.

## Career Interests

- Software Development
- Artificial Intelligence
- Machine Learning
- Data Analytics
- Data Science
- Software Quality Assurance
- Business Intelligence
- Big Data Analytics

## Features

- Modern and responsive user interface
- Light and dark mode
- Interactive project showcase
- Professional experience timeline
- Academic achievements and education
- Resume preview and download
- Contact form with database integration
- Automated email notifications
- Server-side form validation
- Spam protection and rate limiting
- Smooth animations and scroll navigation
- Search engine optimization

## Featured Projects

| Project | Area |
| --- | --- |
| OptiSafe — Microsleep Detection System | AI, IoT, Computer Vision |
| Weekly Inventory Demand Forecasting | Machine Learning, Data Analytics |
| Predictive Analytics for Bank Marketing | Machine Learning, Big Data |
| Software Testing and Quality Assurance | QA, Functional Testing, UAT |
| LensaMemoria | Full-Stack Web Development |
| TaxPro | UI/UX Design |
| Quiz 4 Little Programmer | Software Development |

## Academic Achievements

- Vice-Chancellor's Gold Medal Award
- First Class Honours — CGPA 3.88
- Gold Medal — ICIIC 2026
- Silver Medal — MaGlEx 2025
- Bronze Medal — INTeLEX 2024

## Technology Stack

### Frontend

- React
- JavaScript
- Tailwind CSS
- Motion
- Lucide React
- React Icons
- Swiper

### Backend

- Laravel
- PHP
- MySQL
- Laravel Mail
- Axios

### Development Tools

- Visual Studio Code
- Laragon
- Composer
- Node.js
- npm
- Vite
- Git and GitHub

## System Architecture

```mermaid
flowchart TD
    A[Website Visitor] --> B[React Frontend]
    B --> C[Laravel Backend]
    C --> D[Form Validation]
    D --> E[(MySQL Database)]
    D --> F[Laravel Mail]
    F --> G[SMTP Email Notification]
```

## Local Installation

### Prerequisites

- PHP 8.3 or higher
- Composer
- Node.js and npm
- MySQL
- Git

### 1. Clone the repository

```bash
git clone https://github.com/amirulimn/personal-portfolio.git
cd personal-portfolio
```

### 2. Install dependencies

```bash
composer install
npm install
```

### 3. Configure the environment

```bash
cp .env.example .env
php artisan key:generate
```

For Windows PowerShell:

```powershell
Copy-Item .env.example .env
php artisan key:generate
```

### 4. Configure the database

Create a MySQL database named `portfolio_db` and update the database configuration in `.env`.

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=portfolio_db
DB_USERNAME=root
DB_PASSWORD=
```

### 5. Run database migrations

```bash
php artisan migrate
```

### 6. Start the application

Run the Laravel development server:

```bash
php artisan serve
```

In a separate terminal, start Vite:

```bash
npm run dev
```

Visit http://127.0.0.1:8000 in your browser.

### Production Build

```bash
npm run build
```

## Contact

I am currently open to career opportunities, professional networking and project collaborations.

- GitHub: [amirulimn](https://github.com/amirulimn)
- LinkedIn: [Amirul Iman](https://www.linkedin.com/in/amirulimn/)

---

Designed and developed by Amirul Iman.

Built with passion, curiosity and a commitment to continuous learning.
