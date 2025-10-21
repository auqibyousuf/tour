# TourApp - Your Ultimate Travel Companion

A comprehensive travel platform built with Next.js, TypeScript, and ShadCN UI that provides hotel bookings, cab services, traffic monitoring, and personalized recommendations.

## 🚀 Features

### Core Services
- **Hotel Booking** - Search and book accommodations with advanced filtering
- **Cab Services** - Real-time cab booking with location-based search
- **Traffic Status** - Live traffic monitoring and route optimization
- **Personal Recommendations** - AI-powered suggestions based on preferences
- **Admin Portal** - Travel agent dashboard for managing services

### Technical Features
- **Responsive Design** - Mobile-first approach with modern UI
- **SEO Optimized** - Complete meta tags, sitemap, and robots.txt
- **Accessibility** - WCAG 3.0 compliant with proper ARIA labels
- **Atomic Design** - Well-structured component architecture
- **Real-time Updates** - Live data synchronization
- **Advanced Filtering** - Multiple filter options for all services

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, ShadCN UI Components
- **Database**: MongoDB with Mongoose
- **State Management**: React Query (TanStack Query)
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Authentication**: JWT with bcryptjs
- **Development**: ESLint, Prettier

## 📁 Project Structure

```
TOUR_APP/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── hotels/            # Hotel booking page
│   ├── cabs/              # Cab booking page
│   ├── traffic/           # Traffic status page
│   ├── recommendations/   # Personal recommendations
│   ├── admin/             # Admin portal
│   └── layout.tsx         # Root layout
├── components/            # Component library
│   ├── atoms/             # Basic UI components
│   ├── molecules/         # Composite components
│   ├── organisms/         # Complex components
│   ├── layout/            # Layout components
│   └── ui/                # ShadCN UI components
├── lib/                   # Utilities and configurations
├── models/                # Database models
└── types/                 # TypeScript type definitions
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB
- npm or yarn

### Installation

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

   Update `.env.local` with your configuration:
   ```env
   MONGODB_URI=mongodb://localhost:27017/tourapp
   NEXTAUTH_SECRET=your-secret-key-here
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Pages & Features

### Homepage (`/`)
- Hero section with search functionality
- Feature highlights
- Responsive design with animations

### Hotel Booking (`/hotels`)
- Advanced search and filtering
- Real-time availability
- Price comparison
- Rating and review system

### Cab Services (`/cabs`)
- Location-based search
- Real-time driver tracking
- Multiple vehicle types
- Pricing calculator

### Traffic Status (`/traffic`)
- Live traffic monitoring
- Route optimization
- Traffic alerts
- Alternative route suggestions

### Recommendations (`/recommendations`)
- Personalized suggestions
- Advanced filtering options
- Like/favorite system
- Category-based recommendations

### Admin Portal (`/admin`)
- Travel agent dashboard
- Service management
- Analytics and reporting
- User management

## 🎨 Design System

### Atomic Design Approach
- **Atoms**: Basic UI elements (buttons, inputs, badges)
- **Molecules**: Composite components (search bars, cards)
- **Organisms**: Complex components (hero sections, feature grids)
- **Templates**: Page layouts
- **Pages**: Complete page implementations

### ShadCN UI Components
All UI components are built using ShadCN UI for consistency and accessibility:
- Button, Card, Input, Badge
- Dialog, Sheet, Dropdown Menu
- Navigation Menu, Tabs, Accordion
- Form, Select, Checkbox, Radio Group
- Progress, Alert, Skeleton

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Hotels
- `GET /api/hotels` - Get hotels with filtering
- `POST /api/hotels` - Create new hotel
- `GET /api/hotels/[id]` - Get hotel details

### Cabs
- `GET /api/cabs` - Get cabs with location filtering
- `POST /api/cabs` - Create new cab
- `GET /api/cabs/[id]` - Get cab details

## 🎯 Accessibility Features

- **WCAG 3.0 Compliance** - Full accessibility support
- **Keyboard Navigation** - Complete keyboard support
- **Screen Reader Support** - Proper ARIA labels and roles
- **Skip Navigation** - Skip to main content links
- **Color Contrast** - High contrast ratios
- **Focus Management** - Proper focus indicators

## 📊 SEO Features

- **Meta Tags** - Complete meta tag implementation
- **Open Graph** - Social media sharing optimization
- **Twitter Cards** - Twitter sharing optimization
- **Sitemap** - Automatic sitemap generation
- **Robots.txt** - Search engine crawling rules
- **Structured Data** - Schema.org markup

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
- **Netlify**: Use `npm run build` and deploy the `out` folder
- **Railway**: Connect GitHub repository and deploy
- **DigitalOcean**: Use App Platform for easy deployment

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [ShadCN UI](https://ui.shadcn.com/) for the amazing component library
- [Next.js](https://nextjs.org/) for the powerful React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the beautiful icons

## 📞 Support

For support, email support@tourapp.com or join our Discord community.

---

**Built with ❤️ by the TourApp Team**
