# CloudComp AFL3 - Supabase Authentication + Realtime Database

Student management web app built with Express.js and Supabase (BaaS).

## Features
- CRUD on table `students` (Supabase Database)
- Authentication: register (email verification), login, logout, protected API (Supabase Auth)
- Realtime Database: Supabase Realtime (`postgres_changes`) forwarded to the browser via Server-Sent Events, so every open tab updates automatically

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and fill in `SUPABASE_URL` and `SUPABASE_KEY`
3. In Supabase: enable Realtime on table `students`, enable the Email provider, set Site URL to `http://localhost:3000` and add `http://localhost:3000/**` to Redirect URLs
4. `node server.js`
5. Open http://localhost:3000

## Table
`students` (`id` int8 identity, `name` text, `major` text, `gpa` numeric)
