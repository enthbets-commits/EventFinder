# EventFinder – Event Discovery Application

**Live Application:** https://event-finder-gamma-black.vercel.app  
**GitHub Repository:** https://github.com/enthbets-commits/EventFinder

## Project Overview

EventFinder is a responsive event discovery application built with React. It allows users to explore events, view individual event details, and save their favorite events.

The application integrates the Ticketmaster Discovery API to retrieve real-world event information. It also includes user registration, login, authentication, and protected routes using Supabase.

## Features

- **Event Discovery:** Browse events using the Ticketmaster Discovery API.
- **Event Details:** View information about individual events.
- **Favorites:** Save and remove favorite events.
- **User Registration:** Create an account using an email address and password.
- **User Login:** Authenticate existing users.
- **User Logout:** Securely sign out of an account.
- **Protected Routes:** Restrict access to pages that require authentication.
- **Responsive Design:** Supports mobile phones, tablets, and desktop screens.
- **API Error Handling:** Handles unsuccessful API responses and empty event results.

## Technologies Used

- React
- JavaScript
- Vite
- React Router
- CSS
- Bootstrap
- Supabase Authentication
- Ticketmaster Discovery API
- Vitest
- React Testing Library
- Vercel
- Git and GitHub

## Application Routes

| Route | Description | Access |
|---|---|---|
| `/` | Home page | Public |
| `/events` | Browse events | Public |
| `/events/:id` | Individual event details | Public |
| `/about` | About EventFinder | Public |
| `/login` | User login | Public |
| `/register` | User registration | Public |
| `/favorites` | Saved favorite events | Authenticated users |

## Authentication and Security

EventFinder uses Supabase Authentication to manage user accounts and sessions.

Authentication features include:

- Email and password registration.
- Login using existing credentials.
- Logout functionality.
- JWT-based authentication managed by Supabase.
- Protected routes using React Router.
- Password validation requiring at least eight characters.

React's default JSX escaping helps protect against common cross-site scripting (XSS) issues when displaying text.

Supabase manages authentication sessions and tokens. The application does not implement a custom authentication cookie or custom CSRF-token system.

Protected routes provide client-side access control. Any future database operations involving private user data should also use appropriate Supabase Row Level Security (RLS) policies.

## API Integration

EventFinder uses the Ticketmaster Discovery API to retrieve event information.

The application supports:
- Retrieving events.
- Searching events by city.
- Retrieving individual event details.
- Handling empty API responses.
- Handling unsuccessful API requests.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- A Ticketmaster Developer account
- A Supabase account

### 1. Clone the Repository

```bash
git clone https://github.com/enthbets-commits/EventFinder.git
cd EventFinder
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory.

Add the following variables:

```env
VITE_TICKETMASTER_API_KEY=your_ticketmaster_api_key
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the example values with your actual credentials.

**Important:** Never commit your `.env` file to GitHub. It should remain in `.gitignore`.

Vite exposes variables prefixed with `VITE_` to client-side code. Ticketmaster API keys and Supabase publishable keys should therefore be treated as browser-visible values, not private server secrets. Never place a Supabase secret or service-role key in the frontend.

### 4. Start the Development Server

```bash
npm run dev
```

Open the local application:

http://localhost:5173

## Testing

EventFinder uses Vitest and React Testing Library for automated testing.

Run the test suite:

```bash
npm test
```

The project includes automated tests covering:

- Ticketmaster API success responses.
- Empty API responses.
- API error handling.
- Individual event retrieval.
- Favorites Context functionality.
- Header navigation.
- Authentication context.
- Login and registration.
- Protected routes.

**Latest test results:** 22 tests passing across 7 test files.

## Production Build

To create a production build, run:

```bash
npm run build
```

Vite generates the production files in the `dist` directory.

## Deployment

EventFinder is deployed using Vercel.

Production URL:

https://event-finder-gamma-black.vercel.app

The application is connected to GitHub, allowing updates pushed to the `main` branch to trigger new production deployments.

Production environment variables are configured through Vercel project settings.

## Project Repository

GitHub: https://github.com/enthbets-commits/EventFinder

Live Application: https://event-finder-gamma-black.vercel.app

---

**EventFinder – Discover Events. Save Favorites. Stay Connected.**