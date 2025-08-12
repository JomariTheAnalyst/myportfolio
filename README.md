# DeepPortfolio 🚀

A comprehensive, production-ready Next.js 15 portfolio website featuring three distinct professional profiles, AI assistant, 3D interactive elements, and a complete admin dashboard.

## ✨ Features

### 🎯 Core Features
- **Three Specialized Profiles**: Software Engineer, Machine Learning Engineer, Data Analyst
- **Local AI Assistant**: ~10k parameter keyword-matching system (no external API calls)
- **3D Interactive Elements**: STI College ID lace with hidden Easter eggs
- **Admin Dashboard**: Password-protected JWT authentication with full CRUD operations
- **GitHub Integration**: Real-time repository data and contribution heatmaps
- **Visitor Reactions**: Emoji-based feedback system with analytics
- **Public Roadmap**: Project status tracking with automatic achievement migration
- **Interactive Resume**: Filterable skills and expandable job details

### 🎨 Design & UX
- **Black & White Theme**: Strict monochrome design with light/dark toggle
- **Smooth Animations**: Powered by Framer Motion
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Social Media Layouts**: Modern, clean, and professional interface
- **Accessibility**: WCAG compliant with proper focus management

### 🛠️ Technical Stack
- **Frontend**: Next.js 15, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM, SQLite
- **3D Graphics**: React Three Fiber, Drei
- **Animations**: Framer Motion
- **State Management**: SWR for data fetching
- **Authentication**: JWT with bcrypt password hashing
- **Database**: SQLite with Prisma ORM

## 📁 Project Structure

```
deepportfolio/
├── components/
│   ├── 3d/
│   │   └── IDLace.tsx              # Interactive 3D STI College text
│   ├── ui/
│   │   ├── Button.tsx              # Reusable button component
│   │   ├── Card.tsx                # Card component with variants
│   │   ├── Input.tsx               # Form input component
│   │   └── Badge.tsx               # Badge/tag component
│   ├── AIAssistant.tsx             # Local AI chat interface
│   ├── Footer.tsx                  # Site footer with links
│   ├── GitHubSection.tsx           # GitHub integration display
│   ├── Layout.tsx                  # Main layout wrapper
│   ├── Navigation.tsx              # Site navigation
│   ├── ProfilePage.tsx             # Reusable profile page template
│   └── ThemeToggle.tsx             # Dark/light mode toggle
├── lib/
│   ├── ai/
│   │   ├── assistant.ts            # AI assistant logic (~10k params)
│   │   └── keywords.ts             # Knowledge base keywords
│   ├── auth.ts                     # JWT authentication utilities
│   ├── github.ts                   # GitHub API integration
│   └── prisma.ts                   # Prisma client configuration
├── pages/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login.ts            # Admin login endpoint
│   │   │   └── logout.ts           # Admin logout endpoint
│   │   ├── ai/
│   │   │   └── chat.ts             # AI assistant chat endpoint
│   │   ├── github/
│   │   │   ├── repos.ts            # GitHub repositories API
│   │   │   └── contributions.ts    # GitHub contributions API
│   │   └── projects/
│   │       └── [id]/
│   │           └── react.ts        # Project reaction endpoint
│   ├── admin/
│   │   ├── dashboard.tsx           # Admin dashboard home
│   │   └── login.tsx               # Admin login page
│   ├── data-analyst.tsx            # Data analyst profile page
│   ├── machine-learning-engineer.tsx # ML engineer profile page
│   ├── software-engineer.tsx       # Software engineer profile page
│   ├── index.tsx                   # Homepage
│   ├── _app.tsx                    # Next.js app wrapper
│   └── _document.tsx               # Custom document
├── prisma/
│   ├── schema.prisma               # Database schema
│   └── seed.ts                     # Database seeding script
├── styles/
│   └── globals.css                 # Global styles and Tailwind
├── .env.example                    # Environment variables template
├── next.config.js                  # Next.js configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── tsconfig.json                   # TypeScript configuration
└── package.json                    # Dependencies and scripts
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/JomariTheAnalyst/deepportfolio.git
   cd deepportfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` with your configuration:
   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="your-super-secret-jwt-key"
   ADMIN_PASSWORD="admin123"
   GITHUB_TOKEN="your-github-token" # Optional
   GITHUB_USERNAME="YourGitHubUsername"
   NEXT_PUBLIC_GITHUB_USERNAME="YourGitHubUsername"
   NEXT_PUBLIC_SITE_URL="http://localhost:3000"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Push database schema
   npm run db:push
   
   # Seed the database with initial data
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🗄️ Database Schema

The application uses SQLite with Prisma ORM. Key models include:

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

## 🤖 AI Assistant

The local AI assistant features:
- **~10,000 parameters** through keyword matching
- **No external API calls** - completely local processing
- **Contextual responses** based on portfolio content
- **Suggestion system** for better user interaction
- **Response caching** for improved performance
- **Multi-category knowledge base** covering skills, experience, projects, and more

## 🎮 3D Interactive Elements

- **STI College ID Lace**: Interactive 3D text with hover effects
- **Easter Egg System**: Hidden surprises revealed through interaction
- **Smooth Animations**: React Three Fiber powered 3D graphics
- **Responsive 3D**: Adapts to different screen sizes

## 🔐 Admin Dashboard

Access the admin dashboard at `/admin/login` with:
- **Default Password**: `admin123` (change in production!)
- **JWT Authentication**: Secure session management
- **Full CRUD Operations**: Manage all content types
- **Draft/Publish System**: Content visibility control
- **Media Upload**: File management system
- **Analytics Dashboard**: Visitor insights and reaction data

### Admin Features:
- ✅ Projects management
- ✅ Achievements tracking
- ✅ Skills updating
- ✅ Testimonials management
- ✅ FAQ system
- ✅ Roadmap planning
- ✅ Media uploads
- ✅ Visitor analytics

## 📊 GitHub Integration

- **Real-time Repository Data**: Latest repos with stats
- **Contribution Heatmap**: Visual activity representation
- **Automatic Updates**: Cached data with smart refresh
- **Rate Limit Handling**: Graceful API error management

## 🎯 Visitor Reactions

- **Emoji-based Feedback**: Like, Love, Fire, Clap, Mind Blown
- **IP-based Tracking**: Prevents duplicate reactions
- **Real-time Updates**: Live reaction counts
- **Admin Analytics**: Detailed reaction insights

## 🗺️ Public Roadmap

- **Project Status Tracking**: Upcoming → In Progress → Completed
- **Automatic Migration**: Completed items become achievements
- **Priority System**: Organize by importance
- **Progress Tracking**: Visual progress indicators

## 🎨 Theming

The application features a strict black and white theme:
- **Light Mode**: White backgrounds, black text
- **Dark Mode**: Black backgrounds, white text
- **Consistent Branding**: No colors except for interactive elements
- **Smooth Transitions**: Animated theme switching

## 📱 Responsive Design

- **Mobile-First**: Optimized for all screen sizes
- **Touch-Friendly**: Proper touch targets and gestures
- **Performance Optimized**: Lazy loading and code splitting
- **SEO Friendly**: Proper meta tags and structured data

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy automatically on push

### Manual Deployment
```bash
# Build the application
npm run build

# Start production server
npm start
```

### Environment Variables for Production
```env
DATABASE_URL="your-production-database-url"
JWT_SECRET="your-production-jwt-secret"
ADMIN_PASSWORD="your-secure-admin-password"
GITHUB_TOKEN="your-github-token"
NEXT_PUBLIC_SITE_URL="https://your-domain.com"
```

## 🧪 Development Commands

```bash
# Development
npm run dev              # Start development server
npm run build           # Build for production
npm run start           # Start production server
npm run lint            # Run ESLint
npm run type-check      # TypeScript type checking

# Database
npm run db:generate     # Generate Prisma client
npm run db:push         # Push schema to database
npm run db:migrate      # Create and run migrations
npm run db:seed         # Seed database with initial data
npm run db:studio       # Open Prisma Studio
npm run db:reset        # Reset database (destructive)
```

## 📋 Checklist Verification

✅ **Core Requirements**
- [x] Next.js 15 with TypeScript
- [x] Three distinct profile pages
- [x] Black and white theme with toggle
- [x] Local AI assistant (~10k parameters)
- [x] 3D interactive STI College ID lace
- [x] Easter egg functionality
- [x] Admin dashboard with JWT auth
- [x] SQLite with Prisma ORM
- [x] Dynamic content (no hardcoding)

✅ **Advanced Features**
- [x] GitHub integration with real-time data
- [x] Visitor reaction system
- [x] Public roadmap with status tracking
- [x] Interactive resume with filtering
- [x] AI-powered FAQ generation
- [x] Media upload system
- [x] Visitor analytics
- [x] Smooth animations with Framer Motion

✅ **Technical Implementation**
- [x] Responsive design with Tailwind CSS
- [x] State management with SWR
- [x] API routes for all functionality
- [x] Proper error handling
- [x] Security best practices
- [x] Performance optimization
- [x] SEO optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Jomari Roco**
- Email: roco.jomari29@gmail.com
- GitHub: [@JomariTheAnalyst](https://github.com/JomariTheAnalyst)
- LinkedIn: [linkedin.com/in/jomari-analyst](https://linkedin.com/in/jomari-analyst)

## 🙏 Acknowledgments

- **STI College** - For the educational foundation
- **Next.js Team** - For the amazing framework
- **Vercel** - For hosting and deployment
- **Prisma** - For the excellent ORM
- **React Three Fiber** - For 3D capabilities
- **Framer Motion** - For smooth animations

---

**Built with ❤️ using Next.js, React Three Fiber, and modern web technologies.**

