import React, { useMemo, useState } from "react";
import { Search, Sword, Shield, Flame, Users, BookOpen, Star, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const heroes = [
  { name: "赵云", kingdom: "蜀", role: "攻防均衡", difficulty: "新手友好", tip: "可以把【杀】当【闪】、【闪】当【杀】使用，生存能力强。" },
  { name: "诸葛亮", kingdom: "蜀", role: "控牌辅助", difficulty: "中等", tip: "观星可以提前安排牌序，空城适合防止被【杀】或【决斗】。" },
  { name: "孙权", kingdom: "吴", role: "过牌爆发", difficulty: "中等", tip: "制衡可以重置手牌，适合找关键锦囊或装备。" },
  { name: "曹操", kingdom: "魏", role: "卖血反打", difficulty: "中等", tip: "受到伤害后可以拿造成伤害的牌，适合反制锦囊和高价值牌。" },
  { name: "吕布", kingdom: "群", role: "强攻压制", difficulty: "简单", tip: "无双让对手需要两张【闪】或两张【杀】，单挑压迫感很强。" },
  { name: "貂蝉", kingdom: "群", role: "控制离间", difficulty: "中等", tip: "离间可以制造男性角色互相决斗，适合打乱敌方阵型。" },
];

const guides = [
  { title: "新手先学什么？", tag: "入门", text: "先理解回合流程、身份目标、基本牌、锦囊牌和装备牌。" },
  { title: "身份局怎么判断队友？", tag: "身份局", text: "看出牌目标、救人选择、是否主动压主公血线。" },
  { title: "主公怎么玩不容易暴毙？", tag: "主公", text: "前期不要乱打人，优先保血量和手牌，观察忠臣与反贼。" },
  { title: "反贼什么时候集火？", tag: "反贼", text: "反贼优势在人数，最好集中攻击主公或关键忠臣。" },
];

const cardTypes = [
  { icon: Sword, name: "基本牌", desc: "杀、闪、桃、酒，是最核心的生存和输出牌。" },
  { icon: Flame, name: "锦囊牌", desc: "顺手牵羊、过河拆桥、无中生有、决斗等，用来控场。" },
  { icon: Shield, name: "装备牌", desc: "武器、防具、坐骑，影响距离、防御和攻击方式。" },
  { icon: Users, name: "身份攻略", desc: "主公、忠臣、反贼、内奸的目标和打法完全不同。" },
];

// MVP 用户需求分析
// 1. 新手玩家：想快速知道武将技能、身份怎么玩、什么牌怎么用。
// 2. 老玩家：想查配将、强度、克制关系、模式打法。
// 3. 手机用户：希望像百科一样快速搜索，不想看长文章。
// 4. 内容型用户：希望看到热门攻略、版本更新、排行榜。
// 5. 社区玩家：未来会需要评论区、阵容分享、录像战报。
//
// MVP 第一阶段核心功能：
// - 武将搜索
// - 身份局入门
// - 热门攻略
// - 卡牌分类
// - 新手入口
//
// 暂时不做：
// - 登录系统
// - 社区发帖
// - AI配将
// - 视频系统
// - 数据库后台
//
// MVP目标：
// 先做一个“能查、能看、能搜索”的轻量攻略站。

export default function SanguoshaGuideSite() {
  const [query, setQuery] = useState("");

  const filteredHeroes = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return heroes;
    return heroes.filter((h) =>
      [h.name, h.kingdom, h.role, h.difficulty, h.tip].join(" ").toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/70 via-zinc-950 to-amber-950/40" />
        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm text-amber-200">
                <Star className="h-4 w-4" /> 三国杀攻略站
              </div>
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                查武将、学身份、懂牌局，
                <span className="text-amber-300">一站式攻略</span>
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
                适合新手和进阶玩家快速查询武将技能、卡牌用法、身份局思路和实战技巧。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button className="rounded-2xl bg-amber-500 px-6 py-6 text-base text-zinc-950 hover:bg-amber-400">
                  开始看攻略 <ChevronRight className="ml-1 h-5 w-5" />
                </Button>
                <Button variant="outline" className="rounded-2xl border-zinc-700 px-6 py-6 text-base text-zinc-100 hover:bg-zinc-900">
                  武将图鉴
                </Button>
              </div>
            </div>
            <Card className="rounded-3xl border-zinc-800 bg-zinc-900/70 shadow-2xl">
              <CardContent className="p-6">
                <h2 className="mb-4 text-2xl font-bold text-amber-200">今日推荐</h2>
                <div className="space-y-4">
                  {guides.slice(0, 3).map((g) => (
                    <div key={g.title} className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-4">
                      <div className="mb-2 text-sm text-red-300">{g.tag}</div>
                      <div className="font-semibold">{g.title}</div>
                      <p className="mt-1 text-sm text-zinc-400">{g.text}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <section className="mb-12">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold">快速入口</h2>
              <p className="mt-2 text-zinc-400">按你现在最需要的内容开始查。</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {cardTypes.map(({ icon: Icon, name, desc }) => (
              <Card key={name} className="rounded-3xl border-zinc-800 bg-zinc-900/70 transition hover:-translate-y-1 hover:bg-zinc-900">
                <CardContent className="p-5">
                  <Icon className="mb-4 h-8 w-8 text-amber-300" />
                  <h3 className="text-xl font-bold">{name}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-3xl font-bold">武将图鉴</h2>
              <p className="mt-2 text-zinc-400">搜索武将、势力、定位或打法关键词。</p>
            </div>
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索：赵云 / 蜀 / 强攻"
                className="w-full rounded-2xl border border-zinc-800 bg-zinc-900 px-12 py-3 text-zinc-100 outline-none focus:border-amber-400"
              />
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {filteredHeroes.map((hero) => (
              <Card key={hero.name} className="rounded-3xl border-zinc-800 bg-zinc-900/70">
                <CardContent className="p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-amber-200">{hero.name}</h3>
                    <span className="rounded-full bg-red-500/10 px-3 py-1 text-sm text-red-200">{hero.kingdom}</span>
                  </div>
                  <div className="mb-3 flex gap-2 text-sm">
                    <span className="rounded-full bg-zinc-800 px-3 py-1">{hero.role}</span>
                    <span className="rounded-full bg-zinc-800 px-3 py-1">{hero.difficulty}</span>
                  </div>
                  <p className="leading-7 text-zinc-300">{hero.tip}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section>
          <div className="mb-6 flex items-center gap-3">
            <BookOpen className="h-7 w-7 text-amber-300" />
            <h2 className="text-3xl font-bold">热门攻略</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {guides.map((guide) => (
              <Card key={guide.title} className="rounded-3xl border-zinc-800 bg-zinc-900/70">
                <CardContent className="p-5">
                  <div className="mb-2 text-sm text-amber-300">{guide.tag}</div>
                  <h3 className="text-xl font-bold">{guide.title}</h3>
                  <p className="mt-2 leading-7 text-zinc-400">{guide.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
