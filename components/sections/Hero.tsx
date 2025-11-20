import Link from 'next/link';
import { NewsArticle } from '@/lib/types';

interface HeroProps {
  latestNews?: NewsArticle[];
}

export default function Hero({ latestNews = [] }: HeroProps) {
  // Default news if none provided
  const defaultNews: NewsArticle[] = [
    {
      id: '1',
      title: 'Championship Finals: Block Masters vs Tetris Titans',
      excerpt: 'The stage is set for an epic showdown in the PTL Championship Finals',
      author: 'PTL Staff',
      publishedAt: new Date(),
      category: 'news'
    },
    {
      id: '2',
      title: 'Record-Breaking Performance by Tetris Titans',
      excerpt: 'Titans extend winning streak to 5 with dominant display',
      author: 'Game Highlights',
      publishedAt: new Date(),
      category: 'highlights'
    },
    {
      id: '3',
      title: 'All-Star Team Announced for 2025 Season',
      excerpt: 'Top players from both conferences selected for mid-season showcase',
      author: 'League News',
      publishedAt: new Date(),
      category: 'news'
    },
    {
      id: '4',
      title: 'New T-Spin Meta Dominates Competitive Play',
      excerpt: 'Pro players reveal advanced techniques revolutionizing the game',
      author: 'Strategy Desk',
      publishedAt: new Date(),
      category: 'analysis'
    },
    {
      id: '5',
      title: 'PTL Expands to International Markets',
      excerpt: 'League announces new franchise opportunities in Asia and Europe',
      author: 'Business',
      publishedAt: new Date(),
      category: 'news'
    },
    {
      id: '6',
      title: 'Behind the Blocks: Training with the Pros',
      excerpt: 'Exclusive look at how elite players prepare for competition',
      author: 'Features',
      publishedAt: new Date(),
      category: 'features'
    },
    {
      id: '7',
      title: 'Speed Stackers Acquire Star Player in Trade',
      excerpt: 'Major roster move shakes up Eastern Conference standings',
      author: 'Trade News',
      publishedAt: new Date(),
      category: 'news'
    },
    {
      id: '8',
      title: 'Playoff Picture: Who\'s In, Who\'s Out?',
      excerpt: 'Complete breakdown of postseason implications as regular season winds down',
      author: 'Analysis',
      publishedAt: new Date(),
      category: 'analysis'
    },
    {
      id: '9',
      title: 'PTL TV Announces Enhanced Broadcast Features',
      excerpt: 'New real-time stats overlay and player cams coming to all streams',
      author: 'Media Team',
      publishedAt: new Date(),
      category: 'news'
    }
  ];

  const newsItems = latestNews.length > 0 ? latestNews : defaultNews;

  return (
    <section className="bg-[#0a0f1e] py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured Content Area */}
          <div className="lg:col-span-2">
            {/* Date Badge */}
            <div className="inline-block px-4 py-1 bg-red-600 text-white text-sm font-bold rounded mb-4">
              NOVEMBER 20, 2025
            </div>

            {/* Main Feature Card */}
            <div className="relative bg-[#0f1629] rounded-lg overflow-hidden shadow-2xl group cursor-pointer">
              {/* Animated Tetris Battle GIF Placeholder */}
              <div className="relative aspect-video bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800">
                {/* Placeholder for animated GIF */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="mb-4 text-6xl font-bold opacity-20">⬛🟦🟪🟥</div>
                    <div className="text-2xl font-bold mb-2">HEAD-TO-HEAD BATTLE</div>
                    <div className="text-sm text-blue-300 mb-4">
                      [Animated GIF Placeholder: Two Tetris games in epic battle]
                    </div>
                    <div className="text-xs text-blue-400 font-mono">
                      Replace with: /public/images/tetris-battle-animation.gif
                    </div>
                  </div>
                </div>
                
                {/* Animated blocks pattern overlay */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Crect x='0' y='0' width='10' height='10'/%3E%3Crect x='20' y='10' width='10' height='10'/%3E%3Crect x='10' y='20' width='10' height='10'/%3E%3Crect x='30' y='30' width='10' height='10'/%3E%3C/g%3E%3C/svg%3E")`
                  }} />
                </div>

                {/* Video/GIF Icon Overlay */}
                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm rounded-full p-3">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                  </svg>
                </div>
              </div>

              {/* Content Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded">
                    CHAMPIONSHIP FINALS
                  </span>
                  <span className="text-white/80 text-sm flex items-center gap-1">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    LIVE NOW
                  </span>
                </div>
                <h2 className="text-white text-3xl font-bold mb-2 group-hover:text-blue-400 transition">
                  The Ultimate Tetris Showdown: Championship Edition
                </h2>
                <p className="text-white/80 text-base">
                  The past 3 seasons saw arguably the 2 best teams in competitive Tetris reach the finals. This year's matchup isn't so clear-cut.
                </p>
              </div>
            </div>

            {/* Secondary Feature (like MLB's second article) */}
            <div className="mt-6 bg-[#0f1629] rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition cursor-pointer">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 rounded" />
                    <span className="text-white/60 text-sm">PTL DAILY</span>
                  </div>
                  <h3 className="text-white text-xl font-bold mb-2 hover:text-blue-400 transition">
                    Breaking Down the Championship Strategies
                  </h3>
                  <p className="text-white/70 text-sm">
                    Expert analysis of the tactics that will decide this year's champion
                  </p>
                </div>
                <div className="relative bg-gradient-to-br from-purple-900 to-blue-900">
                  <div className="absolute inset-0 flex items-center justify-center text-4xl opacity-30">
                    📊
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Latest News Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-[#0f1629] rounded-lg overflow-hidden shadow-xl">
              <div className="border-b border-white/10 p-4">
                <h3 className="text-white text-xl font-bold">Latest News</h3>
              </div>
              <div className="divide-y divide-white/10">
                {newsItems.slice(0, 9).map((article) => (
                  <Link 
                    key={article.id}
                    href={`/news/${article.id}`}
                    className="flex items-start gap-3 p-4 hover:bg-white/5 transition group"
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">
                        {article.category === 'news' && '📰'}
                        {article.category === 'highlights' && '⭐'}
                        {article.category === 'analysis' && '📊'}
                        {article.category === 'features' && '🎬'}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-semibold leading-snug group-hover:text-blue-400 transition">
                        {article.title}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
