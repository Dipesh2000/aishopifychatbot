# AI SEO Blog & Local Caption Generator

## Overview
A full-stack app to generate SEO-friendly blogs and local captions using OpenAI. Supports multiple languages.

## Tech Stack
- Backend: Node.js + Express
- Frontend: React + Tailwind CSS
- AI: OpenAI API

## Features
- Input field for topic/keyword
- Dropdown for output language (English, Hindi, Marathi, Tamil, Gujarati)
- Checkboxes: Generate Blog, Generate Caption, or Both
- Generate button
- Output section with Copy to Clipboard

## Setup
1. Clone the repo
2. Add `.env` file in `backend` with `OPENAI_API_KEY=your_key_here`
3. Install dependencies:
   - `cd backend && npm install`
   - `cd ../frontend && npm install`
4. Run backend: `npm start` in `backend`
5. Run frontend: `npm run dev` in `frontend`

## Scripts
- `npm install` (both backend & frontend)
- `npm run dev` (frontend)
- `npm start` (backend)

## File Structure
- `backend/` - Express server
- `frontend/` - React app
- `.env` - OpenAI API key
- `.gitignore` - Ignore node_modules, build, .env, etc.

---
Replace `your_key_here` with your actual OpenAI API key.
