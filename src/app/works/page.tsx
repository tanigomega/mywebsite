export default function WorksPage() {
  // 実績データの雛形（後から自由に追加・編集可能）
  const works = [
    {
      title: "Personal Website",
      category: "Web Development",
      description: "Next.jsとTailwind CSSを用いて構築した個人の活動拠点サイト。",
      tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      title: "Project Alpha",
      category: "Application / Tool",
      description: "日々の開発や研究の中で制作したツール・成果物の概要。",
      tech: ["React", "Node.js"],
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold font-mono text-white mb-2">
        Works<span className="text-cyan-400">.</span>
      </h1>
      <p className="text-gray-400 font-mono text-sm mb-12">
        Selected projects & achievements
      </p>

      {/* 成果物の格子状陳列（グリッドレイアウト） */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {works.map((work, index) => (
          <div 
            key={index} 
            className="bg-[#111620] border border-gray-800/80 rounded-xl p-6 hover:border-cyan-500/50 transition-colors group flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-mono text-cyan-400 tracking-wider uppercase">
                {work.category}
              </span>
              <h2 className="text-xl font-bold text-white mt-2 group-hover:text-cyan-300 transition-colors">
                {work.title}
              </h2>
              <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                {work.description}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {work.tech.map((t, i) => (
                <span key={i} className="text-xs font-mono bg-gray-800/60 text-gray-300 px-2.5 py-1 rounded-md border border-gray-700/50">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}