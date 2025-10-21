# TourApp - Complete Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Prerequisites](#prerequisites)
3. [Installation](#installation)
4. [Development Setup](#development-setup)
5. [Project Structure](#project-structure)
6. [API Documentation](#api-documentation)
7. [Component Library](#component-library)
8. [Database Setup](#database-setup)
9. [Environment Variables](#environment-variables)
10. [Running the Application](#running-the-application)
11. [Storybook](#storybook)
12. [Deployment](#deployment)
13. [Troubleshooting](#troubleshooting)

## Project Overview

TourApp is a comprehensive travel platform built with Next.js 15, featuring:
- Hotel and cab booking services
- Real-time traffic status
- Personal recommendations
- Admin portal for travel agents
- Custom maps and driving APIs
- SEO optimization and WCAG 3.0 accessibility compliance

### Tech Stack
- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, ShadCN UI
- **Database**: MongoDB with Mongoose
- **Backend**: Next.js API Routes, Express.js
- **State Management**: React Query (TanStack Query)
- **HTTP Client**: Axios
- **Component Documentation**: Storybook
- **Testing**: Vitest

## Prerequisites

Before starting, ensure you have the following installed:

### Required Software
- **Node.js**: Version 18.0 or higher
- **npm**: Version 9.0 or higher (comes with Node.js)
- **MongoDB**: Version 6.0 or higher
- **Git**: For version control

### Optional but Recommended
- **MongoDB Compass**: GUI for MongoDB
- **VS Code**: With TypeScript and Tailwind CSS extensions
- **Postman**: For API testing

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TOUR_APP
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your configuration (see [Environment Variables](#environment-variables))

## Development Setup

### 1. Database Setup

#### MongoDB Installation
- **macOS**: `brew install mongodb-community`
- **Windows**: Download from [MongoDB Download Center](https://www.mongodb.com/try/download/community)
- **Linux**: Follow [MongoDB Installation Guide](https://docs.mongodb.com/manual/installation/)

#### Start MongoDB
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or start manually
mongod --config /usr/local/etc/mongod.conf

# Windows
net start MongoDB

# Linux
sudo systemctl start mongod
```

#### Verify MongoDB is running
```bash
mongosh
# Should connect to MongoDB shell
```

### 2. Environment Configuration

Create `.env.local` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/tourapp
MONGODB_DB_NAME=tourapp

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-here

# Google Maps API (for production)
GOOGLE_MAPS_API_KEY=your-google-maps-api-key

# Next.js
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret

# Email (for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### 3. Start Development Server

```bash
# Start the development server
npm run dev

# The application will be available at http://localhost:3000
```

## Project Structure

```
TOUR_APP/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── auth/                 # Authentication endpoints
│   │   ├── hotels/               # Hotel-related APIs
│   │   ├── cabs/                 # Cab-related APIs
│   │   ├── maps/                 # Maps and geocoding APIs
│   │   └── driving/              # Driving and traffic APIs
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Homepage
│   ├── sitemap.ts                # SEO sitemap
│   └── robots.ts                 # SEO robots.txt
├── components/                    # React Components (Atomic Design)
│   ├── atoms/                    # Basic UI components
│   │   ├── IconButton.tsx
│   │   ├── StatusBadge.tsx
│   │   ├── PriceDisplay.tsx
│   │   └── RatingStars.tsx
│   ├── molecules/                # Composite components
│   │   ├── SearchInput.tsx
│   │   ├── FeatureCard.tsx
│   │   └── ServiceCard.tsx
│   ├── organisms/                # Complex components
│   │   ├── HeroSection.tsx
│   │   └── FeaturesSection.tsx
│   ├── layout/                   # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── ui/                       # ShadCN UI components
├── lib/                          # Utility libraries
│   ├── database.ts               # MongoDB connection
│   ├── maps.ts                   # Maps and driving APIs
│   └── utils.ts                  # Utility functions
├── models/                       # Mongoose models
│   ├── User.ts
│   ├── Hotel.ts
│   └── Cab.ts
├── .storybook/                   # Storybook configuration
├── public/                       # Static assets
├── package.json
├── tailwind.config.js
├── next.config.js
└── tsconfig.json
```

## API Documentation

### Authentication APIs

#### POST `/api/auth/register`
Register a new user.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "securepassword",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": "user_id",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Hotel APIs

#### GET `/api/hotels`
Get list of hotels with optional filters.

**Query Parameters:**
- `location` (optional): Filter by location
- `minPrice` (optional): Minimum price filter
- `maxPrice` (optional): Maximum price filter
- `rating` (optional): Minimum rating filter

**Response:**
```json
{
  "hotels": [
    {
      "id": "hotel_id",
      "name": "Grand Hotel",
      "location": "New York",
      "price": 299,
      "rating": 4.8,
      "amenities": ["WiFi", "Pool", "Gym"],
      "images": ["image_url_1", "image_url_2"]
    }
  ]
}
```

### Cab APIs

#### GET `/api/cabs`
Get list of available cabs.

**Query Parameters:**
- `location` (optional): Current location
- `type` (optional): Cab type (sedan, suv, luxury)

**Response:**
```json
{
  "cabs": [
    {
      "id": "cab_id",
      "driver": {
        "name": "John Driver",
        "rating": 4.9
      },
      "vehicle": {
        "make": "Toyota",
        "model": "Camry",
        "year": 2022
      },
      "location": {
        "latitude": 40.7128,
        "longitude": -74.0060
      },
      "pricing": {
        "baseFare": 2.50,
        "perKmRate": 1.20,
        "perMinuteRate": 0.30
      }
    }
  ]
}
```

### Maps APIs

#### POST `/api/maps/geocode`
Convert address to coordinates.

**Request Body:**
```json
{
  "address": "Times Square, New York"
}
```

**Response:**
```json
{
  "location": {
    "latitude": 40.7580,
    "longitude": -73.9855,
    "address": "Times Square, New York",
    "city": "New York",
    "country": "USA"
  }
}
```

#### POST `/api/maps/route`
Get route between two points.

**Request Body:**
```json
{
  "origin": {
    "latitude": 40.7128,
    "longitude": -74.0060
  },
  "destination": {
    "latitude": 40.7580,
    "longitude": -73.9855
  }
}
```

**Response:**
```json
{
  "route": {
    "distance": 5.2,
    "duration": 15,
    "polyline": "encoded_polyline_string",
    "steps": [
      {
        "instruction": "Head north on Broadway",
        "distance": 2.6,
        "duration": 7,
        "startLocation": {...},
        "endLocation": {...}
      }
    ]
  }
}
```

#### GET `/api/maps/traffic?routeId=route-1`
Get traffic information for a route.

**Response:**
```json
{
  "trafficInfo": {
    "routeId": "route-1",
    "currentDelay": 5,
    "status": "moderate",
    "incidents": [
      {
        "id": "incident-1",
        "type": "construction",
        "description": "Road construction on Main Street",
        "location": {...},
        "severity": "medium",
        "startTime": "2024-01-01T10:00:00Z"
      }
    ]
  }
}
```

### Driving APIs

#### POST `/api/driving/nearby-cabs`
Find nearby cabs.

**Request Body:**
```json
{
  "location": {
    "latitude": 40.7128,
    "longitude": -74.0060
  },
  "radius": 5
}
```

**Response:**
```json
{
  "cabs": [
    {
      "id": "cab-1",
      "driver": {...},
      "vehicle": {...},
      "location": {...},
      "pricing": {...},
      "estimatedArrival": 5
    }
  ]
}
```

#### POST `/api/driving/calculate-fare`
Calculate fare for a trip.

**Request Body:**
```json
{
  "origin": {...},
  "destination": {...},
  "cabType": "sedan"
}
```

**Response:**
```json
{
  "fare": 25.50
}
```

## Component Library

### Atomic Design Structure

#### Atoms
- **IconButton**: Button with icon only
- **StatusBadge**: Status indicator badge
- **PriceDisplay**: Formatted price display
- **RatingStars**: Star rating component

#### Molecules
- **SearchInput**: Search input with buttons
- **FeatureCard**: Feature display card
- **ServiceCard**: Service booking card

#### Organisms
- **HeroSection**: Main hero section
- **FeaturesSection**: Features showcase
- **Header**: Navigation header
- **Footer**: Site footer

### ShadCN UI Components
All ShadCN UI components are available in `components/ui/`:
- Button, Card, Input, Label, Textarea
- Select, Badge, Avatar, Dialog, Sheet
- Navigation Menu, Tabs, Accordion, Carousel
- Form, Progress, Skeleton, Alert, Table
- Checkbox, Radio Group, Switch, Slider

## Database Setup

### MongoDB Collections

#### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: String (user/admin),
  preferences: {
    language: String,
    currency: String,
    notifications: Boolean
  },
  createdAt: Date,
  updatedAt: Date
}
```

#### Hotels Collection
```javascript
{
  _id: ObjectId,
  name: String,
  location: {
    address: String,
    city: String,
    country: String,
    coordinates: {
      latitude: Number,
      longitude: Number
    }
  },
  price: Number,
  rating: Number,
  amenities: [String],
  images: [String],
  rooms: [{
    type: String,
    price: Number,
    available: Boolean
  }],
  policies: {
    checkIn: String,
    checkOut: String,
    cancellation: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

#### Cabs Collection
```javascript
{
  _id: ObjectId,
  driver: {
    name: String,
    phone: String,
    rating: Number,
    licenseNumber: String
  },
  vehicle: {
    make: String,
    model: String,
    year: Number,
    type: String,
    licensePlate: String
  },
  location: {
    latitude: Number,
    longitude: Number,
    address: String
  },
  pricing: {
    baseFare: Number,
    perKmRate: Number,
    perMinuteRate: Number
  },
  availability: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

## Environment Variables

### Required Variables
```env
MONGODB_URI=mongodb://localhost:27017/tourapp
JWT_SECRET=your-jwt-secret-key
```

### Optional Variables
```env
GOOGLE_MAPS_API_KEY=your-google-maps-api-key
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

## Running the Application

### Development Mode
```bash
# Start MongoDB (if not running as service)
mongod

# Start the development server
npm run dev

# Open http://localhost:3000 in your browser
```

### Production Mode
```bash
# Build the application
npm run build

# Start production server
npm start
```

### Other Commands
```bash
# Run linting
npm run lint

# Run tests
npm test

# Start Storybook
npm run storybook
```

## Storybook

### Starting Storybook
```bash
npm run storybook
```

### Available Stories
- **Atoms**: IconButton, StatusBadge, PriceDisplay, RatingStars
- **Molecules**: SearchInput, FeatureCard, ServiceCard
- **Organisms**: HeroSection, FeaturesSection

### Viewing Stories
Open http://localhost:6006 to view all component stories.

## Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
- **Netlify**: Similar to Vercel
- **Railway**: Good for full-stack apps
- **DigitalOcean**: VPS deployment

### Environment Setup for Production
1. Set up MongoDB Atlas (cloud database)
2. Configure environment variables
3. Set up domain and SSL
4. Configure CDN for static assets

## Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error
```bash
# Check if MongoDB is running
mongosh

# If not running, start it
brew services start mongodb-community  # macOS
sudo systemctl start mongod           # Linux
net start MongoDB                     # Windows
```

#### 2. Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

#### 3. Tailwind CSS Not Working
```bash
# Check if PostCSS config exists
ls -la postcss.config.js

# If missing, create it
echo "module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } }" > postcss.config.js
```

#### 4. ShadCN Components Not Found
```bash
# Reinstall ShadCN
npx shadcn@latest init

# Add specific components
npx shadcn@latest add button
```

#### 5. TypeScript Errors
```bash
# Check TypeScript configuration
npx tsc --noEmit

# Install missing types
npm install @types/node @types/react @types/react-dom
```

### Getting Help
1. Check the console for error messages
2. Verify all environment variables are set
3. Ensure MongoDB is running
4. Check if all dependencies are installed
5. Review the API documentation

### Performance Optimization
1. Use React.memo for expensive components
2. Implement lazy loading for routes
3. Optimize images with Next.js Image component
4. Use React Query for efficient data fetching
5. Implement proper caching strategies

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

---

For more detailed information, please refer to the individual component documentation in Storybook or the inline code comments.
