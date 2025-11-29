<h1 align="center">🎥 YoutubersFa – YouTube Creators Directory & Stats Platform</h1>

<p align="center">
  <strong>A Laravel-based platform for listing, tracking, and managing YouTube creators, their content, and community interactions.</strong><br>
  <em>Published as a portfolio project. Not licensed for commercial or production use.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Framework-Laravel-red?style=for-the-badge">
  <img src="https://img.shields.io/badge/Language-PHP%20%7C%20MySQL-blue?style=for-the-badge">
  <img src="https://img.shields.io/badge/Frontend-Blade%20%7C%20Bootstrap-blueviolet?style=for-the-badge">
  <img src="https://img.shields.io/badge/Domain-YouTube%20Creators-success?style=for-the-badge">
  <img src="https://img.shields.io/badge/Status-Showcase%20Only-yellow?style=for-the-badge">
</p>

---

## 📌 Overview

**YoutubersFa** is a Laravel-powered web application for discovering, organizing, and analyzing YouTube creators.  
It focuses on:

- Listing YouTube channels (creators) with detailed metadata  
- Tracking their latest videos and basic stats  
- Providing rating, favorites, VIP benefits, and click tracking  
- Offering an integrated support system and a small digital shop module for selling products/codes  

This repository is published **exclusively as a portfolio sample** to demonstrate database design, Laravel backend structure, and integration with external video platforms.  
It is **not licensed for commercial, personal, or production use**.

---

## ✨ Features

### 🎬 YouTuber Directory

- Store and manage YouTube channels with:
  - Title, avatar, description, region
  - Subscriber and total view counts
  - Channel URL / ID
  - Category (e.g., Gaming, Comedy, Music)
  - Games the creator plays (via a separate `games` table)
- Top & VIP flags for highlighting special creators
- Enable/disable channels for moderation

### 📺 Channel Activities & Video Stats

- Store recent video activities per creator:
  - `publishedAt`, `title`, `description`, `videoId`
  - Basic stats: views, likes, dislikes, comments
- Per-creator activity listing and details pages
- Click tracking for:
  - Channel card views
  - Activity (video list) views
  - Direct video clicks

### ⭐ Ratings & Favorites

- Per-user rating system:
  - Users can rate creators (e.g., 1–5)
  - Ratings stored per user & youtuber
- Favorites support via a favorites field in `users`:
  - Save and highlight favorite creators for quick access

### 🕹 Games & Categories

- `categories` table for high-level content type:
  - Example: Gaming, Comedy, Music
- `games` table for supported games:
  - Example: Dota 2, CS:GO, Valorant, Minecraft, etc.
- Creators can be tagged with one or more games for better discovery

### 💎 VIP Ranks & Subscription Payments

- VIP ranks system (`vip_ranks`):
  - Multiple tiers (e.g., bronze, silver, gold, special)
  - Upload limits (number of allowed uploads/requests)
  - Different prices and multi-month pricing
- Payments table linked to users and VIP ranks:
  - Stores payment price, duration/months, authority codes, and status
- Users can be associated with a VIP rank to unlock extra features

### 📝 Channel Requests & Upload Logs

- `requests` table:
  - Users can submit a channel ID/URL to request adding a new creator
  - Optional category and tags
- `upload_logs` table:
  - Track user uploads (e.g., submitted videos or content)
  - Logged per user with video name and timestamps

### 💬 Ticketing & Support System

- Departments (`departments`):
  - Example: Technical Support, Billing, Management
- Tickets:
  - Users can submit tickets with title, question, attachments, and department
  - Status field for ticket lifecycle
- Ticket answers:
  - Replies from users/admins
  - Attachments support
- Full linkage to users and admins for support workflows

### 🛍 Optional Shop Module

- Shop categories and sub-categories
- Shop products:
  - Name, code, inventory, price
  - Features (dynamic attributes), tags
  - Minimum quantity, description, files, tax configuration
- Shop payments:
  - Linked to users and products
  - Store generated codes and payment status

### 👤 Users & Admins

- Separate `users` and `admins` tables
- Users:
  - Name, username, email, password, channel, favorites, VIP rank
  - Access token field for integrating with external services (e.g., video platform APIs)
- Admins:
  - Name, username, email, password
  - Flag field for roles/permissions (JSON-based)

---

## 🛠 Tech Stack

| Category   | Technology          |
|-----------|---------------------|
| Backend   | Laravel (PHP)       |
| Frontend  | Blade, Bootstrap    |
| Database  | MySQL               |
| Domain    | YouTube Creators & Channels |
| Encoding  | UTF8MB4 (multi-language safe) |
| Auth      | Laravel auth (users & admins) |

---

## 🧱 Architecture (Simplified)

```text
YoutubersFa/
 ├── app/
 │   ├── Models/
 │   │   ├── Youtuber.php
 │   │   ├── Activity.php
 │   │   ├── Category.php
 │   │   ├── Game.php
 │   │   ├── Rating.php
 │   │   ├── Click.php
 │   │   ├── VipRank.php
 │   │   ├── Payment.php
 │   │   ├── Shop/
 │   │   │   ├── ShopCategory.php
 │   │   │   ├── ShopSubCategory.php
 │   │   │   ├── ShopProduct.php
 │   │   │   └── ShopPayment.php
 │   │   ├── Ticket.php
 │   │   ├── TicketAnswer.php
 │   │   ├── Request.php
 │   │   ├── UploadLog.php
 │   │   ├── User.php
 │   │   └── Admin.php
 │   ├── Http/
 │   │   └── Controllers/
 │   │       ├── Front/
 │   │       │   ├── HomeController.php
 │   │       │   ├── YoutuberController.php
 │   │       │   └── ActivityController.php
 │   │       ├── Auth/
 │   │       └── Admin/
 │   └── Services/
 ├── resources/
 │   └── views/
 │       ├── front/
 │       │   ├── home.blade.php
 │       │   ├── youtubers/
 │       │   └── activities/
 │       ├── admin/
 │       └── auth/
 ├── public/
 ├── routes/
 │   └── web.php
 ├── database/
 │   ├── migrations/
 │   └── seeders/
 ├── README.md
 └── .env.example
```

_(File and class names are representative of the schema and typical Laravel conventions.)_

---

## 🚀 Getting Started (Local Development)

> This setup is intended for **local development / review only**  
> and is **not** meant for production deployment.

### Requirements

- PHP 8+  
- Composer  
- MySQL  
- Git  

---

### 1️⃣ Clone the repository

```bash
git clone https://github.com/alirezabehnamnik/youtubersfa.git
cd youtubersfa
```

_(Adjust the repository URL and folder name if needed.)_

---

### 2️⃣ Create a new `.env` file

```bash
cp .env.example .env
```

Update your database credentials and other required keys in `.env`.

---

### 3️⃣ Install dependencies

```bash
composer install
```

---

### 4️⃣ Generate application key

```bash
php artisan key:generate
```

---

### 5️⃣ Run migrations

```bash
php artisan migrate
```

If you want to preload sample data, add and run seeders:

```bash
php artisan db:seed
```

---

### 6️⃣ Start the development server

```bash
php artisan serve
```

Then open:

```
http://localhost:8000
```

---

## 🧹 Useful Artisan Commands

```bash
php artisan migrate:fresh
php artisan optimize
php artisan config:clear
php artisan route:list
```

---

## ⚠ License & Usage Restrictions

This project is **NOT open-source**.  
It is provided strictly for **portfolio and educational purposes**.

You MAY NOT:

- Use it commercially  
- Deploy it publicly  
- Resell or redistribute the code  
- Use it as-is in production environments  

You MAY:

- Read and learn from the code  
- Inspect the database design and relationships  
- Use it as a talking point in interviews  

---

## 👤 Author

**Alireza Behnamnik**  
Full Stack Developer  
Email: info@Alirezabehnamnik.com  
Portfolio: https://Alirezabehnamnik.com
