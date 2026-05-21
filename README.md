# DevPortal CMS - Blog Management System

A full-stack Blog Management System built with the MERN stack (using TypeScript and Vite on the frontend). The platform features dynamic authentication, role-based access control, a Markdown editor body, automated SEO-friendly asset metadata compilation, and an automated backend regex parsing engine that extracts headers (`##` and `###`) from the article body to build a real-time Table of Contents (ToC) anchor tree saved directly into the database.

---

## 🛠️ Tech Stack

### Frontend
* **React 18** with **TypeScript** (Strict Type Safety)
* **Vite** (Ultra-fast modern development build tool)
* **Tailwind CSS v4** (Utility-first styling layout)
* **Lucide React** (Clean, minimalist developer iconography)
* **Axios** (Promise-based HTTP client for API streaming)

### Backend
* **Node.js** & **Express.js** (RESTful API routing engine)
* **Mongoose** (Object Data Modeling for MongoDB storage)
* **JSON Web Tokens (JWT)** (Secure stateless user authorization)
* **CORS Middleware** (Cross-Origin Resource Sharing handling)

### Database
* **MongoDB (Local Instance)** running on port `27017`

---

## 🔐 Role Permissions & Access Control

The platform enforces strict authentication boundaries to differentiate permissions between visitors and registered content creators:

* **Guest User (Unauthenticated):**
  * Can read all publicly published articles via the global blog feed stream.
  * Cannot access the DevPortal CMS Dashboard, draft files, or dispatch new article structures.
* **Registered Author / Admin (Authenticated via JWT):**
  * Granted full authorization privileges to access the Creator Studio Dashboard.
  * Authorized to compile, draft, modify, and publish blog post payloads.
  * Owns access to real-time Table of Contents index generation and state storage mapping.

---

## 🚀 Setup & Installation Instructions

Follow these foundational setup steps to get both application tiers communicating locally.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed and a local **MongoDB Community Server** running background instances on your computer (`localhost:27017`).

### 1. Configure the Backend Server
Navigate to the backend directory and initialize dependencies:
```bash
cd backend
npm install