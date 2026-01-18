# EKO Developers

A modern real estate website built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- Responsive design with modern UI
- Project listings with search and filtering
- Admin panel for content management
- Customer portal
- Interactive maps with Leaflet
- Image galleries with Swiper
- JWT-based authentication

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Maps:** Leaflet / React-Leaflet
- **Carousel:** Swiper
- **Authentication:** JWT with jose
- **Validation:** Zod

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## Environment Variables

Copy `.env.local.example` to `.env.local` and update the values:

```bash
cp .env.local.example .env.local
```

Required variables:
- `JWT_SECRET` - Secret key for JWT tokens (generate a secure random string for production)

## Project Structure

```
├── data/           # JSON data files (content management)
├── public/         # Static assets (images, fonts)
├── src/
│   ├── app/        # Next.js app router pages
│   ├── components/ # Reusable React components
│   ├── lib/        # Utility functions, auth, db
│   └── types/      # TypeScript type definitions
├── scripts/        # Utility scripts
└── ...config files
```

## Deployment

This project is optimized for deployment on [Vercel](https://vercel.com).

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

## License

Private - All rights reserved.
