import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-900 via-purple-900 to-blue-800 text-white overflow-hidden">
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-red-600 rounded-full text-sm font-bold animate-pulse">
            🔴 LIVE NOW
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Elite Tetris
            <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Competition
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Watch the world's best players compete in the fastest-paced puzzle sport
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/watch"
              className="px-8 py-4 bg-red-600 hover:bg-red-700 rounded-lg font-bold text-lg transition transform hover:scale-105"
            >
              Watch Live
            </Link>
            <Link 
              href="/schedule"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur rounded-lg font-bold text-lg transition border border-white/30"
            >
              View Schedule
            </Link>
          </div>
        </div>

        {/* Featured Match Preview */}
        <div className="mt-16 max-w-4xl mx-auto bg-white/10 backdrop-blur rounded-lg p-6 border border-white/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1 text-center">
              <div className="text-3xl font-bold mb-2">Block Masters</div>
              <div className="text-blue-300">15-8</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-blue-300 mb-1">Championship Finals</div>
              <div className="text-4xl font-bold">VS</div>
              <div className="text-sm text-blue-300 mt-1">Best of 7 • Game 4</div>
            </div>
            <div className="flex-1 text-center">
              <div className="text-3xl font-bold mb-2">Tetris Titans</div>
              <div className="text-blue-300">17-6</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
