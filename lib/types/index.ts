export interface Player {
  id: string;
  name: string;
  teamId: string;
  rating: number;
  rank: number;
  avatar?: string;
  stats: PlayerStats;
}

export interface PlayerStats {
  gamesPlayed: number;
  wins: number;
  losses: number;
  winRate: number;
  averageScore: number;
  averageLinesPerGame: number;
  fastestTime?: number;
}

export interface Team {
  id: string;
  name: string;
  abbreviation: string;
  logo?: string;
  colors: {
    primary: string;
    secondary: string;
  };
  conference: 'East' | 'West';
  division: string;
  stats: TeamStats;
}

export interface TeamStats {
  wins: number;
  losses: number;
  winPercentage: number;
  streak: string;
  lastTen: string;
  gamesBack: number;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  homeScore: number;
  awayScore: number;
  date: Date;
  status: 'scheduled' | 'live' | 'final';
  venue?: string;
}

export interface Standing {
  rank: number;
  team: Team;
  stats: TeamStats;
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  publishedAt: Date;
  imageUrl?: string;
  category: 'news' | 'highlights' | 'analysis' | 'features';
}
