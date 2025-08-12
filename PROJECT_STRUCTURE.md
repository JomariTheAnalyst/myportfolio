# DeepPortfolio - Complete Project Structure

This document provides a comprehensive overview of the project structure and file organization for the DeepPortfolio application.

## 📁 Root Directory Structure

```
deepportfolio/
├── 📁 components/           # Reusable React components
├── 📁 lib/                 # Utility functions and configurations
├── 📁 pages/               # Next.js pages and API routes
├── 📁 prisma/              # Database schema and migrations
├── 📁 public/              # Static assets
├── 📁 styles/              # Global styles and CSS
├── 📁 types/               # TypeScript type definitions
├── 📄 .env.example         # Environment variables template
├── 📄 .gitignore           # Git ignore rules
├── 📄 next.config.js       # Next.js configuration
├── 📄 package.json         # Dependencies and scripts
├── 📄 postcss.config.js    # PostCSS configuration
├── 📄 README.md            # Project documentation
├── 📄 tailwind.config.js   # Tailwind CSS configuration
└── 📄 tsconfig.json        # TypeScript configuration
```

## 🧩 Components Directory (`/components`)

### UI Components (`/components/ui`)
```
components/ui/
├── Badge.tsx               # Badge/tag component with variants
├── Button.tsx              # Reusable button with multiple variants
├── Card.tsx                # Card component with header/content
└── Input.tsx               # Form input component with validation
```

### 3D Components (`/components/3d`)
```
components/3d/
└── IDLace.tsx              # Interactive 3D STI College text with Easter eggs
```

### Core Components
```
components/
├── AIAssistant.tsx         # Local AI chat interface with ~10k parameters
├── Footer.tsx              # Site footer with social links
├── GitHubSection.tsx       # GitHub integration with repos and contributions
├── Layout.tsx              # Main layout wrapper with navigation
├── Navigation.tsx          # Responsive navigation with mobile menu
├── ProfilePage.tsx         # Reusable template for profile pages
├── ThemeProvider.tsx       # Theme context provider for dark/light mode
└── ThemeToggle.tsx         # Theme toggle button component
```

## 📚 Library Directory (`/lib`)

### AI System (`/lib/ai`)
```
lib/ai/
├── assistant.ts            # Main AI assistant logic (~10k parameters)
└── keywords.ts             # Knowledge base with keyword mappings
```

### Core Libraries
```
lib/
├── auth.ts                 # JWT authentication utilities
├── github.ts               # GitHub API integration functions
└── prisma.ts               # Prisma client configuration
```

## 📄 Pages Directory (`/pages`)

### API Routes (`/pages/api`)
```
pages/api/
├── auth/
│   ├── login.ts            # Admin login endpoint
│   └── logout.ts           # Admin logout endpoint
├── ai/
│   └── chat.ts             # AI assistant chat endpoint
├── github/
│   ├── contributions.ts    # GitHub contributions heatmap data
│   └── repos.ts            # GitHub repositories data
├── profiles/
│   └── [type].ts           # Dynamic profile data endpoint
└── projects/
    └── [id]/
        └── react.ts        # Project reaction system endpoint
```

### Admin Pages (`/pages/admin`)
```
pages/admin/
├── dashboard.tsx           # Admin dashboard home page
└── login.tsx               # Admin login page with JWT auth
```

### Public Pages
```
pages/
├── data-analyst.tsx        # Data analyst profile page
├── machine-learning-engineer.tsx # ML engineer profile page
├── software-engineer.tsx  # Software engineer profile page
├── index.tsx               # Homepage with profile selection
├── resume.tsx              # Interactive resume with filtering
├── roadmap.tsx             # Public roadmap with project tracking
├── _app.tsx                # Next.js app wrapper with providers
└── _document.tsx           # Custom HTML document structure
```

## 🗄️ Database Directory (`/prisma`)

```
prisma/
├── schema.prisma           # Complete database schema with all models
└── seed.ts                 # Database seeding script with sample data
```

### Database Models Overview
- **Owner**: Portfolio owner information
- **Profile**: Different professional profiles (SE, ML, DA)
- **Project**: Portfolio projects with media and reactions
- **Achievement**: Professional achievements and certifications
- **Skill**: Technical and soft skills with proficiency levels
- **Testimonial**: Client testimonials and reviews
- **Roadmap**: Project planning and status tracking
- **FAQ**: Frequently asked questions
- **AIKnowledge**: AI assistant knowledge base
- **Reaction**: Visitor feedback system
- **Media**: File uploads and media management
- **Experience**: Work experience entries
- **VisitorAnalytics**: Visitor tracking and analytics

## 🎨 Styles Directory (`/styles`)

```
styles/
└── globals.css             # Global styles, Tailwind imports, custom CSS
```

## 🌐 Public Directory (`/public`)

```
public/
├── images/                 # Image assets
│   ├── projects/           # Project screenshots
│   ├── testimonials/       # Testimonial avatars
│   └── avatar.jpg          # Profile avatar
├── fonts/                  # Custom fonts
└── favicon.ico             # Site favicon
```

## 📋 Configuration Files

### Next.js Configuration (`next.config.js`)
- Image optimization settings
- Webpack configuration for Three.js
- Security headers
- Environment variables

### Tailwind Configuration (`tailwind.config.js`)
- Custom color scheme (black & white theme)
- Animation keyframes
- Typography plugin
- Custom spacing and sizing

### TypeScript Configuration (`tsconfig.json`)
- Path aliases for clean imports
- Strict type checking
- Next.js optimizations

### Environment Variables (`.env.example`)
```env
# Database
DATABASE_URL="file:./dev.db"

# Authentication
JWT_SECRET="your-super-secret-jwt-key"
ADMIN_PASSWORD="admin123"

# GitHub Integration
GITHUB_TOKEN="your-github-token"
GITHUB_USERNAME="JomariTheAnalyst"

# Public Variables
NEXT_PUBLIC_GITHUB_USERNAME="JomariTheAnalyst"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

## 🚀 Key Features Implementation

### 1. Three Profile Pages
- **Software Engineer** (`/software-engineer`)
- **Machine Learning Engineer** (`/machine-learning-engineer`)
- **Data Analyst** (`/data-analyst`)

Each profile page uses the `ProfilePage` component with dynamic data fetching.

### 2. Local AI Assistant
- **Location**: `/components/AIAssistant.tsx` + `/lib/ai/`
- **Parameters**: ~10,000 through keyword matching system
- **Features**: Contextual responses, suggestions, caching

### 3. 3D Interactive Elements
- **Location**: `/components/3d/IDLace.tsx`
- **Technology**: React Three Fiber + Drei
- **Features**: Interactive STI College text, Easter eggs

### 4. Admin Dashboard
- **Authentication**: JWT-based with HTTP-only cookies
- **Features**: Full CRUD operations, analytics, media upload
- **Security**: Password protection, role-based access

### 5. GitHub Integration
- **Real-time Data**: Repository information and stats
- **Contribution Heatmap**: Visual activity representation
- **Caching**: Smart refresh with error handling

### 6. Visitor Reactions
- **System**: Emoji-based feedback (Like, Love, Fire, etc.)
- **Storage**: IP-based tracking to prevent duplicates
- **Analytics**: Admin dashboard insights

### 7. Public Roadmap
- **Status Tracking**: Upcoming → In Progress → Completed
- **Auto-migration**: Completed items become achievements
- **Filtering**: By status, category, priority

## 🛠️ Development Workflow

### Setup Commands
```bash
npm install                 # Install dependencies
npm run db:generate        # Generate Prisma client
npm run db:push           # Push schema to database
npm run db:seed           # Seed with sample data
npm run dev               # Start development server
```

### Build Commands
```bash
npm run build             # Build for production
npm run start             # Start production server
npm run lint              # Run ESLint
npm run type-check        # TypeScript checking
```

### Database Commands
```bash
npm run db:studio         # Open Prisma Studio
npm run db:migrate        # Create migration
npm run db:reset          # Reset database (destructive)
```

## 📊 Performance Optimizations

1. **Code Splitting**: Automatic with Next.js
2. **Image Optimization**: Next.js Image component
3. **Caching**: API responses cached appropriately
4. **Lazy Loading**: Components loaded on demand
5. **Bundle Analysis**: Webpack bundle optimization

## 🔒 Security Features

1. **JWT Authentication**: Secure admin access
2. **HTTP-only Cookies**: XSS protection
3. **CSRF Protection**: SameSite cookie attribute
4. **Input Validation**: All API endpoints validated
5. **Rate Limiting**: Planned for production

## 📱 Responsive Design

- **Mobile-first**: Tailwind CSS approach
- **Breakpoints**: sm, md, lg, xl, 2xl
- **Touch-friendly**: Proper touch targets
- **Performance**: Optimized for mobile networks

## 🎯 SEO Optimization

- **Meta Tags**: Dynamic per page
- **Structured Data**: JSON-LD markup
- **Sitemap**: Auto-generated
- **Open Graph**: Social media previews
- **Performance**: Core Web Vitals optimized

This structure provides a scalable, maintainable, and feature-rich portfolio application with modern web development best practices.

