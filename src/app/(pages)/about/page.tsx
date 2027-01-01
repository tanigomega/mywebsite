import type { Metadata } from "next";
import { ArrowUpRight, Award } from "lucide-react";
import Avatar from "@/components/ui/Avatar";
import BrandIcon from "@/components/ui/BrandIcon";
import FriendList from "@/components/ui/FriendList";
import PageHeader from "@/components/ui/PageHeader";
import SkillIcon from "@/components/ui/SkillIcon";
import { friends } from "@/data/friends";
import { visibleLinks } from "@/data/links";
import { getNav } from "@/data/site";

export const metadata: Metadata = { title: "Profile" };

// プロフィール項目（後から自由に増減・編集可能）
type Item = { text: string; href?: string };
const profile: { label: string; value: string | Item[] }[] = [
  { label: "所属", value: "電気通信大学情報理工学域 I 類メディア情報学プログラム" },
  { label: "誕生日", value: "6月13日" },
  { label: "年齢", value: "20歳" },
  { label: "出身地", value: "新潟県長岡市"},
  { label: "趣味", value: "旅行, ゲーム, 推し活" },
  { label: "推しキャラ", value:[{text:"花隈千冬（tokyo6/小樽潮風高校Project）" , href:"https://tokyo6.tokyo/hanakumachifuyu/"}, 
                          {text:"小豆沢こはね（プロセカ）", href:"https://pjsekai.sega.jp/character/unite03/kohane/index.html"}, 
                          {text:"下呂美月（温泉むすめ）", href:"https://onsen-musume.jp/character/gero_mitsuki"}

  ]},
];

// スキル一覧
const skillCategories = [
  {
    category: "開発",
    skills: ["TypeScript", "Python", "C", "Ruby", "C#", "Unity"],
  },
  {
    category: "創作",
    skills: [
      "AviUtl2",
      "YMM4",
      "Blender",
      "MotionBuilder",
      "Daslight5",
      "Synthesizer V Studio 2",
    ],
  },
  {
    category: "ツール・環境",
    skills: ["VS Code", "Git", "GitHub", "LaTeX", "Ubuntu"],
  },
];

// 資格。date（取得した年月）は書きたいときだけ入れてください
const qualifications: { name: string; date?: string }[] = [
  { name: "国内旅行業務取扱管理者", date: "2025.10" },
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
      <PageHeader {...getNav("/about")} label="About me" />

      <Row title="PROFILE">
        <div className="flex items-center gap-5">
          <Avatar size={80} priority />
          <div>
            <p className="text-3xl font-semibold tracking-tight">Keity</p>
            <p className="mt-1 font-mono text-sm text-muted">tanigomega</p>
          </div>
        </div>
        <dl className="mt-8 border-t border-line text-sm">
          {profile.map((p) => (
            <div
              key={p.label}
              className="grid grid-cols-[80px_1fr] gap-4 border-b border-line py-3"
            >
              <dt className="text-muted">{p.label}</dt>
              <dd>
                {typeof p.value === "string"
                  ? p.value
                  : p.value.map((item, i) => (
                      <span key={item.text}>
                        {i > 0 && ", "}
                        {item.href ? (
                          <a
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border-b border-muted transition-colors hover:border-accent hover:text-accent"
                          >
                            {item.text}
                          </a>
                        ) : (
                          item.text
                        )}
                      </span>
                    ))}
              </dd>
            </div>
          ))}
        </dl>
      </Row>

      <Row title="SKILLS">
        <div className="space-y-8">
          {skillCategories.map((cat) => (
            <div key={cat.category}>
              <h3 className="mb-3 text-sm font-semibold">{cat.category}</h3>
              <ul className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-2.5 rounded border border-line bg-panel px-3.5 py-2 font-mono text-[13px]"
                  >
                    <SkillIcon name={skill} className="h-5 w-5 shrink-0" />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Row>

      <Row title="QUALIFICATIONS">
        <ul className="space-y-4">
          {qualifications.map((q) => (
            <li key={q.name} className="flex items-center gap-3">
              <Award aria-hidden className="h-5 w-5 shrink-0 text-accent" />
              <span className="font-semibold">{q.name}</span>
              {q.date && (
                <span className="shrink-0 font-mono text-xs text-muted">
                  <span aria-hidden className="mr-3">-</span>
                  {q.date}
                </span>
              )}
            </li>
          ))}
        </ul>
      </Row>

      {/* 中身は src/data/links.ts */}
      <Row title="LINKS">
        <ul className="grid border-t border-line sm:grid-cols-2">
          {visibleLinks.map((l) => (
            <li key={l.name} className="flex items-center gap-3 border-b border-line py-3">
              <BrandIcon name={l.name} className="h-5 w-5 shrink-0" />
              <a
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-muted transition-colors hover:border-accent hover:text-accent"
              >
                {l.name}
                <ArrowUpRight aria-hidden strokeWidth={1.5} className="h-4 w-4" />
              </a>
            </li>
          ))}
        </ul>
      </Row>

      {/* 中身は src/data/friends.ts */}
      {friends.length > 0 && (
        <Row title="FRIENDS">
          <FriendList friends={friends} />
        </Row>
      )}
    </div>
  );
}
