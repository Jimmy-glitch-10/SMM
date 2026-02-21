# SMM Platform Frontend

AI-Powered Social Media Management Platform - Frontend

## Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will run at `http://localhost:3000`

### Build

```bash
npm run build
npm start
```

## Project Structure

```
frontend/
├── app/                 # Next.js app directory
│   ├── dashboard/       # Dashboard page
│   ├── calendar/        # Content calendar
│   ├── content/         # Content hub
│   ├── ai-assistant/    # AI assistant
│   ├── analytics/       # Analytics dashboard
│   ├── inbox/          # Smart inbox
│   ├── reports/        # Reports
│   ├── settings/       # Settings
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page (redirects to dashboard)
│   └── globals.css     # Global styles
├── components/          # Reusable React components
│   ├── layout/         # Layout components (Sidebar, Header)
│   ├── dashboard/      # Dashboard-specific components
│   ├── calendar/       # Calendar components
│   ├── content/        # Content hub components
│   ├── ai-assistant/   # AI assistant components
│   ├── analytics/      # Analytics components
│   └── inbox/          # Inbox components
├── lib/                # Utility functions and types
├── public/             # Static assets
├── package.json        # Dependencies
├── tsconfig.json       # TypeScript config
├── tailwind.config.ts  # Tailwind CSS config
└── next.config.js      # Next.js config
```

## Features

### 1. Dashboard
- Real-time statistics and metrics
- Engagement overview with charts
- Recent activity tracking
- Channel status monitoring
- Trending content detection
- Quick action buttons

### 2. Content Calendar
- Month view with drag-and-drop scheduling
- Post planning and management
- Bulk scheduling functionality
- Best time to post AI suggestions
- Timezone-aware scheduling

### 3. Content Hub
- Content ideation with AI suggestions
- Draft management and approval workflow
- Version history tracking
- Media library with smart search
- Multi-platform content organization
- Content templates

### 4. AI Assistant
- Conversational AI for content suggestions
- Post optimization recommendations
- Content improvement suggestions
- Sentiment analysis
- Comment analysis and insights
- Real-time engagement alerts

### 5. Smart Inbox
- Unified comment and reply center
- Sentiment detection for responses
- Convert replies to standalone posts
- Multi-platform conversation management
- Team collaboration features

### 6. Analytics Dashboard
- Platform performance breakdown
- Content type performance analysis
- Audience insights and demographics
- Growth metrics and trends
- Best posting times identification
- Competitor benchmarking (future)

### 7. Reports
- Automated report generation
- Email scheduling
- Export to PDF and shareable links
- Custom report creation
- Multi-brand reporting

### 8. Settings
- Account management
- Security and API key management
- Notification preferences
- Appearance customization
- Dark mode support

## Supported Platforms

- Facebook Page
- X (Twitter)
- Instagram
- LinkedIn Profile & Company Page
- Google Business Profile
- YouTube
- Pinterest
- TikTok
- Mastodon
- Threads
- Telegram
- WhatsApp Business
- Bluesky

## Technology Stack

- **Framework**: Next.js 14
- **Frontend**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Forms**: React Hook Form
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **HTTP Client**: Axios
- **UI Components**: Radix UI

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## Mock Data

This is a frontend-only application with mock data and services. To integrate with a backend:

1. Create API service layer in `lib/api/`
2. Replace mock data services with actual API calls
3. Configure `NEXT_PUBLIC_API_URL` in `.env.local`

## Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_API_TIMEOUT=30000
NEXT_PUBLIC_ENABLE_ANALYTICS=true
NEXT_PUBLIC_ENABLE_AI_FEATURES=true
NEXT_PUBLIC_ENABLE_REPORTING=true
NEXT_PUBLIC_SUPPORTED_PLATFORMS=facebook,twitter,instagram,linkedin,youtube,pinterest,tiktok,threads,bluesky,mastodon,telegram,whatsapp
```

## Future Enhancements

- Backend API integration
- Real-time WebSocket updates
- User authentication and role-based access
- Multi-tenant support
- Advanced analytics with ML
- Competitor benchmarking
- White-label customization
- Mobile app
- Browser extensions

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## License

Proprietary - All rights reserved
