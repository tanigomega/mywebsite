import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import { getNav } from "@/data/site";

export const metadata: Metadata = { title: "About" };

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
    skills: ["TypeScript", "Python", "C", "Ruby", "C#"],
  },
  {
    category: "Creativity",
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
  { period: "2025 — now", role: "電気通信大学Ⅰ類" },
  { period: "2022 — 2025", role: "新潟県立長岡高等学校" },
];

// 左に見出し、右に内容の2カラム
function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-b border-line py-12 md:grid-cols-[200px_1fr]">
      <h2 className="font-mono text-xs tracking-widest text-accent">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <PageHeader {...getNav("/about")} />

      <Row title="PROFILE">
        <p className="text-3xl font-semibold tracking-tight">Keity</p>
        <p className="mt-1 font-mono text-sm text-muted">Kenshin Takahashi / tanigomega</p>
        <dl className="mt-8 border-t border-line text-sm">
          {profile.map((p) => (
            <div
              key={p.label}
              className="grid grid-cols-[80px_1fr] gap-4 border-b border-line py-3"
            >
              <dt className="text-muted">{p.label}</dt>
              <dd>{p.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 max-w-2xl leading-relaxed text-muted">
          Webフロントエンド技術や情報工学の探求、および個人プロジェクトの制作・発信を行っています。
        </p>
      </Row>

      <Row title="SKILLS">
        <div className="space-y-8">
          {skillCategories.map((cat) => (
            <div key={cat.category}>
              <h3 className="mb-3 text-sm font-semibold">{cat.category}</h3>
              <ul className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded border border-line bg-panel px-3 py-1.5 font-mono text-xs"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Row>

      <Row title="BACKGROUND">
        <ol className="space-y-8">
          {timeline.map((item) => (
            <li key={item.period} className="grid gap-1 sm:grid-cols-[140px_1fr] sm:gap-6">
              <span className="font-mono text-xs leading-7 text-muted">{item.period}</span>
              <div>
                <h3 className="text-lg font-semibold">{item.role}</h3>
                {item.organization && (
                  <p className="mt-0.5 text-sm text-muted">{item.organization}</p>
                )}
                {item.description && (
                  <p className="mt-2 text-sm leading-relaxed text-fg/90">{item.description}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Row>
    </div>
  );
}
