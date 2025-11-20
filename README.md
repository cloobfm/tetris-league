# PTL - Professional Tetris League

A modern, sports-focused website for professional Tetris leagues, inspired by MLB.com's design and built with Next.js 15 and Tailwind CSS.

## 🎮 Features

- **Hero Section**: Dynamic hero with live match indicators and featured games
- **Live Scores**: Real-time match scores with team information
- **League Standings**: Conference-based standings tables with detailed stats
- **Responsive Design**: Mobile-first design that works on all devices
- **Modern UI**: Gradient backgrounds, smooth transitions, and glassmorphism effects
- **TypeScript**: Full type safety throughout the application
- **Component Architecture**: Reusable UI components for scalability

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 📁 Project Structure

```
tetris-league/
├── app/
│   ├── layout.tsx          # Root layout with Header/Footer
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Main navigation header
│   │   └── Footer.tsx      # Site footer
│   ├── sections/
│   │   └── Hero.tsx        # Homepage hero section
│   └── ui/
│       ├── ScoreCard.tsx   # Match score display
│       └── StandingsTable.tsx  # League standings table
├── lib/
│   └── types/
│       └── index.ts        # TypeScript type definitions
└── public/
    └── images/             # Static assets
```

## 🎨 Design Features

### Color Scheme
- Primary: Blue gradient (#1e40af to #3b82f6)
- Accent: Purple (#7c3aed)
- Success: Green (#059669)
- Danger: Red (#dc2626)

### Components
- **Header**: Sticky navigation with top bar for quick links
- **ScoreCard**: Live/final game scores with team colors
- **StandingsTable**: Full conference standings with win streaks
- **Hero**: Animated background with featured match preview

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 3
- **Language**: TypeScript
- **Font**: Inter (Google Fonts)

## 📊 Data Structure

The app uses TypeScript interfaces for:
- `Team`: Team information and stats
- `Player`: Player profiles and statistics
- `Match`: Game scores and status
- `Standing`: League standings data
- `NewsArticle`: News and updates

## 🔮 Future Features

- [ ] Player profiles and statistics
- [ ] Video streaming integration
- [ ] Live match updates via WebSocket
- [ ] User authentication and profiles
- [ ] Fantasy league integration
- [ ] Mobile app (React Native)
- [ ] API for third-party integrations

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Inspired by MLB.com's professional sports design
- Built with modern web technologies
- Designed for the competitive Tetris community
