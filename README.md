# Zeerostock Assignment 

This repository contains both assignments:
- Part A: Inventory Search API + UI
- Part B: Inventory Database + APIs

## Project Structure
- part-a-inventory-search/
- part-b-inventory-database/

## Environment Check (done)
- Node.js
- npm
- Python

## Quick Start
### Part A
1. cd part-a-inventory-search/backend
2. npm install
3. npm start
4. Open http://localhost:4000

### Part B
1. cd part-b-inventory-database
2. npm install
3. npm start
4. Use API base http://localhost:5000

## Deployment Setup

### 1) Deploy both backends on Render
This repo includes render.yaml at the project root to deploy both services:
- zeerostock-part-a-backend
- zeerostock-part-b-backend

Steps:
1. Push repo to GitHub.
2. In Render, choose New +, then Blueprint.
3. Select this repository.
4. Render reads render.yaml and creates both backend services.

### 2) Deploy frontend on Vercel
1. Import same repository in Vercel.
2. Set Root Directory to part-a-inventory-search/frontend.
3. Deploy.

### 3) Connect Vercel frontend to Part A backend
Edit part-a-inventory-search/frontend/config.js:

window.API_BASE_URL = "https://your-part-a-backend.onrender.com";

Commit and push this change so Vercel redeploys.

## Ready-to-Submit Links Checklist
1. GitHub Repository Link:
	https://github.com/your-username/your-repo-name
2. Frontend Deployment Link (Vercel):
	https://your-frontend.vercel.app
3. Backend Deployment Links (Render):
	https://your-part-a-backend.onrender.com
	https://your-part-b-backend.onrender.com
4. Screen Recording Link:
	https://drive.google.com/file/d/your-screen-recording-link/view
