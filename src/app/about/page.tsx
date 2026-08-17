export default function AboutPage() {
  // スキル一覧の構造化データ（後から自由に増減・編集可能）
  const skillCategories = [
    {
      category: "Languages",
      skills: ["TypeScript", "Python", "C", "Ruby","C#"],
    },
    {
      category: "Creativity",
      skills: ["AviUtl", "YMM4", "Unity", "Blender","MotionBuilder","Daslight", "Synthesizer V Studio 2"],
    },
  ];

  // 経歴・活動年譜のデータ
  const timeline = [
    {
      period: "2025 - now",
      role: "電気通信大学Ⅰ類",
    },
    {
      period: "2022-2025",
      role: "新潟県立長岡高等学校",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-gray-200">
      
      {/* 頁見出し */}
      <header className="mb-16">
        <h1 className="text-3xl sm:text-4xl font-bold font-mono text-white tracking-tight">
          About<span className="text-cyan-400">.</span>
        </h1>
        <p className="text-gray-400 font-mono text-sm mt-2">
          Profile, technical skills, and career timeline.
        </p>
      </header>

      <div className="space-y-16">

        {/* 1. Profile（人物像） */}
        <section>
          <h2 className="text-xl font-bold font-mono text-white mb-6 flex items-center gap-2 border-b border-gray-800 pb-3">
            <span className="text-cyan-400">#</span> Profile
          </h2>
          <div className="bg-[#111620] border border-gray-800/80 rounded-2xl p-8 space-y-4 leading-relaxed">
            <div className="font-mono text-lg font-semibold text-white">
              Keity / Kenshin Takahashi <span className="text-sm font-normal text-gray-400">/ tanigomega</span>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-x-4 gap-y-3 text-sm">
              <dt className="text-gray-400 font-mono flex items-center">
                <span className="text-cyan-400 mr-2">▸</span>大学
              </dt>
              <dd className="text-gray-200 font-medium">電気通信大学</dd>

              <dt className="text-gray-400 font-mono flex items-center">
                <span className="text-cyan-400 mr-2">▸</span>所属
              </dt>
              <dd className="text-gray-200 font-medium">情報理工学域 I類（情報系）</dd>

              <dt className="text-gray-400 font-mono flex items-center">
                <span className="text-cyan-400 mr-2">▸</span>資格
              </dt>
              <dd className="text-gray-200 font-medium">国内旅行業務取扱管理者</dd>

              <dt className="text-gray-400 font-mono flex items-center">
                <span className="text-cyan-400 mr-2">▸</span>関心
              </dt>
              <dd className="text-gray-200 font-medium">Webフロントエンド開発 / アルゴリズム / UI設計</dd>
            </dl>

            {/* 簡潔な一言・補足文 */}
            <p className="text-gray-400 text-sm border-t border-gray-800/60 pt-4 leading-relaxed">
              Webフロントエンド技術や情報工学の探求、および個人プロジェクトの制作・発信を行っています。
            </p>
          </div>
        </section>

        {/* 2. Skills（技術・道具） */}
        <section>
          <h2 className="text-xl font-bold font-mono text-white mb-6 flex items-center gap-2 border-b border-gray-800 pb-3">
            <span className="text-cyan-400">#</span> Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {skillCategories.map((cat, idx) => (
              <div key={idx} className="bg-[#111620] border border-gray-800/80 rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-mono font-semibold text-cyan-400 mb-4 tracking-wider uppercase">
                    {cat.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill, sIdx) => (
                      <span 
                        key={sIdx} 
                        className="text-xs font-mono bg-gray-800/60 text-gray-300 px-3 py-1.5 rounded-lg border border-gray-700/50 hover:border-gray-500 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Experience（経歴・年譜） */}
        <section>
          <h2 className="text-xl font-bold font-mono text-white mb-6 flex items-center gap-2 border-b border-gray-800 pb-3">
            <span className="text-cyan-400">#</span> Background
          </h2>
          <div className="relative border-l border-gray-800 ml-4 space-y-10 pl-6 py-2">
            {timeline.map((item, idx) => (
              <div key={idx} className="relative group">
                {/* タイムラインの結節点（ドット） */}
                <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 rounded-full bg-gray-700 border-2 border-[#0a0d12] group-hover:bg-cyan-400 group-hover:scale-125 transition-all duration-200" />
                
                <span className="text-xs font-mono text-cyan-400 tracking-wider">
                  {item.period}
                </span>
                <h3 className="text-lg font-bold text-white mt-1">
                  {item.role}
                </h3>
                <div className="text-xs font-mono text-gray-400 mt-0.5 mb-2">
                  {item.organization}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}