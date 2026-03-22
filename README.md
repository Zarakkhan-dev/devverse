# Devverse IT Solutions - Full Stack Application

A comprehensive full-stack application featuring a public website, admin CMS, and job portal system.

## Tech Stack

- **Frontend**: Next.js 16.2 (React 19)
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with HTTP-only cookies
- **Styling**: Tailwind CSS with custom animations

## Features

### Public Website
- Home page with hero, features, and services sections
- Services page
- Portfolio page
- Testimonials page
- Careers page with job listings
- Contact form

### Admin CMS
- Dashboard with statistics
- Projects management (CRUD)
- Testimonials management (CRUD)
- Jobs management (CRUD)
- Applications viewer
- Contact messages viewer

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Navigate to project directory:
```bash
cd devverse
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

4. Edit `.env.local` with your MongoDB connection string:
```
MONGODB_URI=mongodb://localhost:27017/devverse
JWT_SECRET=your-secret-key
```

5. Start the development server:
```bash
npm run dev
```

### Creating Admin User

After starting the server, create your admin user by visiting:
```
http://localhost:3000/api/init
```

Or use curl:
```bash
curl -X POST http://localhost:3000/api/init \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@devverse.tech", "password": "your-password"}'
```

Default credentials:
- Email: admin@devverse.tech
- Password: admin123

### Accessing Admin Panel

1. Go to http://localhost:3000/admin/login
2. Login with your admin credentials
3. Access the dashboard at http://localhost:3000/admin/dashboard

## Project Structure

```
devverse/
├── src/
│   ├── app/
│   │   ├── api/              # API routes
│   │   ├── admin/            # Admin pages
│   │   ├── services/
│   │   ├── portfolio/
│   │   ├── testimonials/
│   │   ├── careers/
│   │   └── contact/
│   ├── components/           # Shared components
│   ├── db/
│   │   ├── config.ts        # MongoDB connection
│   │   └── models/          # Mongoose models
│   ├── lib/
│   │   └── auth.ts          # Auth utilities
│   └── types/               # TypeScript types
├── public/
└── package.json
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## API Endpoints

### Public
- `POST /api/contact` - Submit contact form
- `GET /api/projects` - Get all projects
- `GET /api/testimonials` - Get all testimonials
- `GET /api/jobs` - Get all jobs

### Protected (Admin)
- `POST /api/projects` - Create project
- `PUT /api/projects` - Update project
- `DELETE /api/projects` - Delete project
- Same pattern for testimonials, jobs, applications, contacts

## Database Collections

- `users` - Admin users
- `projects` - Portfolio projects
- `testimonials` - Client testimonials
- `contacts` - Contact form submissions
- `jobs` - Job postings
- `applications` - Job applications

## UI Features

- Glass morphism design
- Animated gradients
- Responsive layout
- Dark theme
- Smooth transitions
- Hover effects

## Security

- JWT authentication with HTTP-only cookies
- Password hashing with bcrypt
- Protected API routes
- Input validation

## Environment Variables

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT tokens |
| `NODE_ENV` | Environment (development/production) |

## License

Private - All rights reserved
