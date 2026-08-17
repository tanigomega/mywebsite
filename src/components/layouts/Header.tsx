import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full bg-[#0a0d12] border-b border-gray-800 text-white sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* 屋号（ロゴ） */}
        <Link 
          href="/" 
          className="font-mono text-xl font-bold tracking-wider hover:opacity-80 transition-opacity"
        >
          Keity's homepage<span className="text-cyan-400"></span>
        </Link>

        {/* ナビゲーションリンク */}
        <nav className="flex items-center gap-8 font-mono text-sm">
          <Link 
            href="/about" 
            className="text-gray-400 hover:text-cyan-400 transition-colors"
          >
            about
          </Link>
          <Link 
            href="/works" 
            className="text-gray-400 hover:text-cyan-400 transition-colors"
          >
            works
          </Link>
        </nav>

      </div>
    </header>
  );
}