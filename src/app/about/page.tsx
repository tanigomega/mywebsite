import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";

export const metadata: Metadata = { title: "ABOUT" };

// プロフィール項目（後から自由に増減・編集可能）
const profile = [
  { label: "大学", value: "電気通信大学" },
  { label: "所属", value: "情報理工学域 I類（情報系）" },
  { label: "資格", value: "国内旅行業務取扱管理者" },
  { label: "関心", value: "Webフロントエンド開発 / アルゴリズム / UI設計" },
];

// スキル一覧
const skillCategories = [
  {
    category: "Languages",
    color: "bg-aqua-soft",
    skills: ["TypeScript", "Python", "C", "Ruby", "C#"],
  },
  {
    category: "Creativity",
    color: "bg-lilac-soft",
    skills: [
      "AviUtl",
      "YMM4",
      "Unity",
      "Blender",
      "MotionBuilder",
      "Daslight",
      "Synthesizer V Studio 2",
    ],
  },
];

// 経歴。organization と description は書きたいときだけ入れてください
type TimelineItem = {
  period: string;
  role: string;
  organization?: string;
  description?: string;
};

const timeline: TimelineItem[] = [
  { period: "2025 - now", role: "電気通信大学Ⅰ類" },
  { period: "2022 - 2025", role: "新潟県立長岡高等学校" },
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-6 flex items-center gap-3 text-2xl font-black tracking-widest">
      <span aria-hidden className="h-3 w-3 rounded-full bg-aqua" />
      {children}
    </h2>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <PageHeader label="ABOUT" sub="じこしょうかい" color="aqua" />

      <div className="space-y-16">
        {/* Profile */}
        <section>
          <SectionTitle>PROFILE</SectionTitle>
          <div className="rounded-[2rem] border-4 border-white bg-paper p-6 shadow-sm sm:p-10">
            <p className="text-2xl font-black">
              Keity
              <span className="ml-3 text-base font-bold text-ink-soft">
                Kenshin Takahashi / tanigomega
              </span>
            </p>
            <dl className="mt-6 grid grid-cols-1 gap-x-4 gap-y-3 text-sm sm:grid-cols-[90px_1fr]">
              {profile.map((p) => (
                <div key={p.label} className="contents">
                  <dt className="w-fit rounded-full bg-aqua-soft px-3 py-0.5 text-center font-bold text-aqua sm:w-full">
                    {p.label}
                  </dt>
                  <dd className="mb-2 font-bold sm:mb-0 sm:py-0.5">{p.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 border-t-2 border-dashed border-aqua-soft pt-5 text-sm leading-relaxed text-ink-soft">
              Webフロントエンド技術や情報工学の探求、および個人プロジェクトの制作・発信を行っています。
            </p>
          </div>
        </section>

        {/* Skills */}
        <section>
          <SectionTitle>SKILLS</SectionTitle>
          <div className="grid gap-6 md:grid-cols-2">
            {skillCategories.map((cat) => (
              <div
                key={cat.category}
                className={`rounded-[2rem] border-4 border-white ${cat.color} p-6`}
              >
                <h3 className="mb-4 text-sm font-black tracking-widest">{cat.category}</h3>
                <ul className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-paper px-3 py-1.5 text-xs font-bold shadow-sm"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Background */}
        <section>
          <SectionTitle>BACKGROUND</SectionTitle>
          <ol className="relative ml-3 space-y-8 border-l-4 border-dotted border-aqua-soft py-2 pl-8">
            {timeline.map((item) => (
              <li key={item.period} className="relative">
                <span
                  aria-hidden
                  className="absolute -left-[43px] top-1 h-5 w-5 rounded-full border-4 border-cream bg-aqua"
                />
                <span className="font-mono text-xs font-bold text-aqua">{item.period}</span>
                <h3 className="mt-1 text-lg font-black">{item.role}</h3>
                {item.organization && (
                  <p className="mt-0.5 text-xs font-bold text-ink-soft">{item.organization}</p>
                )}
                {item.description && (
                  <p className="mt-2 text-sm leading-relaxed">{item.description}</p>
                )}
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
