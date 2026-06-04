export const dynamic = "force-dynamic";

import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/db";
import PlannerWidget from "@/components/PlannerWidget";

const ATTRACTIONS = [
  { name: "莫赫悬崖", region: "克莱尔郡", img: "https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=600&q=80", tall: true },
  { name: "都柏林城堡", region: "都柏林", img: "https://images.unsplash.com/photo-1549918864-48ac978761a4?w=400&q=80", tall: false },
  { name: "巨人堤道", region: "北爱尔兰", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80", tall: false },
  { name: "基拉尼国家公园", region: "克里郡", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80", tall: true },
  { name: "戈尔韦老城", region: "戈尔韦", img: "https://images.unsplash.com/photo-1590012914597-c7b69c4bfd6b?w=400&q=80", tall: false },
  { name: "邦拉提城堡", region: "克莱尔郡", img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=80", tall: false },
  { name: "威克洛山地", region: "威克洛郡", img: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=600&q=80", tall: true },
];

const REVIEWS = [
  { name: "王先生", city: "上海", text: "全程司导非常专业，能用流利中文讲解每个景点的历史，孩子也很喜欢。接待规格超乎预期，住宿安排非常用心。", stars: 5, trip: "亲子爱尔兰8日" },
  { name: "李女士", city: "北京", text: "蜜月旅行选择 Eire Elite 非常正确。城堡酒店入住体验一生难忘，所有细节都为我们提前安排好了，完全不需要操心。", stars: 5, trip: "城堡蜜月5日" },
  { name: "张总", city: "深圳", text: "商务考察顺带玩了几个高尔夫球场，球场预约和装备安排都很周到。回来之后已经推荐给了好几位朋友。", stars: 5, trip: "商务高尔夫7日" },
];

const DESTINATIONS = [
  { flag: "🇮🇪🇬🇧", title: "爱尔兰 + 英国", desc: "都柏林出发，经海峡至伦敦、爱丁堡，感受不列颠多元风情", days: "12–16天" },
  { flag: "🇮🇪🏴󠁧󠁢󠁳󠁣󠁴󠁿", title: "爱尔兰 + 苏格兰", desc: "凯尔特文化溯源之旅，威士忌酒庄、高地风光一网打尽", days: "10–14天" },
  { flag: "🇮🇪🇮🇸", title: "爱尔兰 + 冰岛", desc: "极光追逐与绿岛奇境，北极光下的火山温泉体验", days: "12–15天" },
  { flag: "🇮🇪🇫🇷", title: "爱尔兰 + 法国", desc: "从都柏林至巴黎，文化艺术与美食红酒的双重享受", days: "10–14天" },
];

export default async function HomePage() {
  const hotRoutes = await prisma.route.findMany({
    where: { isHot: true },
    take: 3,
    orderBy: { createdAt: "asc" },
  });

  const featuredRoutes = await prisma.route.findMany({
    take: 7,
    orderBy: { createdAt: "asc" },
  });

  const sampleRoute = featuredRoutes[0];
  const sampleDays = Array.isArray(sampleRoute?.days)
    ? (sampleRoute.days as { day: number; title: string; description: string; highlights: string[] }[])
    : [];

  return (
    <main>
      {/* ── Hero ── */}
      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{ background: "var(--color-primary)" }}
      >
        <div className="container-site w-full pt-28 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left editorial copy */}
          <div className="lg:col-span-5 z-10">
            <p
              className="text-xs font-bold uppercase tracking-[0.2em] mb-6"
              style={{ color: "var(--color-inverse-primary)" }}
            >
              都柏林本地团队 · 全程中文服务
            </p>
            <h1
              className="text-5xl lg:text-6xl font-bold leading-[1.15] mb-6"
              style={{ fontFamily: "var(--font-serif)", color: "#ffffff" }}
            >
              爱尔兰
              <br />
              <span style={{
                background: "linear-gradient(135deg, var(--color-inverse-primary) 0%, var(--color-gold) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>高端私家团</span>
              <br />
              定制之旅
            </h1>
            <p
              className="text-lg leading-relaxed mb-10 max-w-md"
              style={{ color: "rgba(239,242,235,0.8)" }}
            >
              都柏林本地车队，政府及大使馆接待经验。
              专为华人旅客打造沉浸式爱尔兰深度游。
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/planner"
                className="px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-200 hover:scale-[1.02] hover:brightness-110"
                style={{ background: "var(--color-gold)", color: "var(--color-on-gold)" }}
              >
                免费定制行程
              </Link>
              <Link
                href="/inspiration"
                className="px-8 py-3.5 rounded-full text-base font-semibold border transition-all duration-200 hover:bg-white/10"
                style={{ borderColor: "rgba(255,255,255,0.3)", color: "#ffffff" }}
              >
                浏览路线
              </Link>
            </div>
            {/* Stats */}
            <div className="mt-14 flex gap-8">
              {[["500+", "高端团组"], ["98%", "好评率"], ["10年", "本地经验"]].map(([num, label]) => (
                <div key={label}>
                  <p className="text-2xl font-bold" style={{ color: "var(--color-inverse-primary)" }}>{num}</p>
                  <p className="text-xs mt-1" style={{ color: "rgba(239,242,235,0.6)" }}>{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right photo collage */}
          <div className="hidden lg:block lg:col-span-7 relative h-[560px]">
            <div className="absolute top-0 left-[5%] w-[48%] h-[56%] rounded-2xl overflow-hidden shadow-2xl" style={{ transform: "rotate(-2deg)" }}>
              <Image src="https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=800&q=85" alt="莫赫悬崖" fill className="object-cover" />
            </div>
            <div className="absolute top-[8%] right-0 w-[44%] h-[50%] rounded-2xl overflow-hidden shadow-2xl" style={{ transform: "rotate(1.5deg)" }}>
              <Image src="https://images.unsplash.com/photo-1549918864-48ac978761a4?w=700&q=85" alt="都柏林" fill className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-[10%] w-[40%] h-[46%] rounded-2xl overflow-hidden shadow-2xl" style={{ transform: "rotate(1deg)" }}>
              <Image src="https://images.unsplash.com/photo-1590012914597-c7b69c4bfd6b?w=700&q=85" alt="戈尔韦" fill className="object-cover" />
            </div>
            <div className="absolute bottom-[5%] right-[2%] w-[46%] h-[44%] rounded-2xl overflow-hidden shadow-2xl" style={{ transform: "rotate(-1.5deg)" }}>
              <Image src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=85" alt="基拉尼" fill className="object-cover" />
            </div>
            {/* Caption pill */}
            <div className="absolute bottom-[30%] left-0 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 shadow-lg" style={{ transform: "rotate(-1deg)" }}>
              <span className="material-symbols-outlined text-base" style={{ color: "var(--color-primary)" }}>verified</span>
              <span className="text-xs font-semibold" style={{ color: "var(--color-primary)" }}>大使馆级别接待</span>
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-[60px]">
            <path d="M0 60 L0 30 Q360 0 720 30 Q1080 60 1440 30 L1440 60 Z" fill="#f8faf4" />
          </svg>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section className="py-24" style={{ background: "var(--color-surface)" }}>
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: "var(--color-secondary)" }}>为什么选择我们</p>
            <h2 className="text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
              爱尔兰最懂中国旅客的团队
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: "military_tech", title: "大使馆级别接待", desc: "与多国驻爱尔兰大使馆保持长期合作，接待外交要员及高端商务代表团，服务标准经国际认证。", highlight: false },
              { icon: "tune", title: "深度私人定制", desc: "每条路线量身打造，从城堡酒店预订到私人导游安排，所有细节提前规划，让您全程无忧。", highlight: true },
              { icon: "storefront", title: "本地直营无中间商", desc: "都柏林注册运营公司，本地车队直营，无代理无加价。您支付的每一分钱都用在旅途体验上。", highlight: false },
            ].map(({ icon, title, desc, highlight }) => (
              <div
                key={title}
                className="rounded-2xl p-8 transition-all duration-300 card-hover"
                style={{
                  background: highlight ? "var(--color-primary-container)" : "var(--color-surface-container-low)",
                  border: highlight ? "1px solid rgba(0,75,35,0.2)" : "1px solid transparent",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                  style={{ background: highlight ? "rgba(147,214,160,0.2)" : "var(--color-surface-container)" }}
                >
                  <span className="material-symbols-outlined text-2xl" style={{ color: highlight ? "var(--color-inverse-primary)" : "var(--color-primary)", fontVariationSettings: "'FILL' 1" }}>
                    {icon}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-serif)", color: highlight ? "var(--color-on-primary-container)" : "var(--color-on-surface)" }}>
                  {title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: highlight ? "rgba(121,187,135,0.9)" : "var(--color-on-surface-variant)" }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Routes ── */}
      <section className="py-24" style={{ background: "var(--color-surface-container-low)" }}>
        <div className="container-site">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: "var(--color-secondary)" }}>精选路线</p>
              <h2 className="text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
                热门爱尔兰行程
              </h2>
            </div>
            <Link
              href="/inspiration"
              className="hidden md:flex items-center gap-2 text-sm font-semibold transition-colors hover:opacity-70"
              style={{ color: "var(--color-primary)" }}
            >
              查看全部路线
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>

          {/* Top grid: 1 large + 2 stacked */}
          {featuredRoutes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              {/* Large card */}
              <RouteCard route={featuredRoutes[0]} index={0} large />
              {/* Two stacked */}
              <div className="grid grid-rows-2 gap-5">
                {featuredRoutes.slice(1, 3).map((r, i) => (
                  <RouteCard key={r.id} route={r} index={i + 1} />
                ))}
              </div>
            </div>
          )}

          {/* Bottom grid: 4 horizontal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredRoutes.slice(3, 7).map((r, i) => (
              <RouteCard key={r.id} route={r} index={i + 3} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/inspiration"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold"
              style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
            >
              查看全部路线
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Sample Itinerary ── */}
      {sampleRoute && sampleDays.length > 0 && (
        <section className="py-24" style={{ background: "var(--color-surface)" }}>
          <div className="container-site">
            <div className="text-center mb-14">
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: "var(--color-secondary)" }}>行程示例</p>
              <h2 className="text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
                深度游览，每天都有惊喜
              </h2>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Sticky side panel */}
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <div className="rounded-2xl overflow-hidden shadow-green-md">
                  <div className="relative h-52">
                    <Image
                      src="https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=700&q=80"
                      alt={sampleRoute.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,50,21,0.8) 0%, transparent 50%)" }} />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-xs font-bold uppercase tracking-wider px-2 py-1 rounded" style={{ background: "var(--color-gold)", color: "var(--color-on-gold)" }}>
                        HOT
                      </span>
                    </div>
                  </div>
                  <div className="p-6" style={{ background: "var(--color-surface-container-low)" }}>
                    <h3 className="text-xl font-bold mb-1" style={{ fontFamily: "var(--font-serif)" }}>{sampleRoute.title}</h3>
                    {sampleRoute.subtitle && <p className="text-sm mb-4" style={{ color: "var(--color-on-surface-variant)" }}>{sampleRoute.subtitle}</p>}
                    <div className="flex flex-wrap gap-3 mb-5">
                      <span className="flex items-center gap-1 text-xs" style={{ color: "var(--color-on-surface-variant)" }}>
                        <span className="material-symbols-outlined text-sm">schedule</span>
                        {sampleRoute.duration} 天
                      </span>
                      <span className="flex items-center gap-1 text-xs" style={{ color: "var(--color-on-surface-variant)" }}>
                        <span className="material-symbols-outlined text-sm">location_on</span>
                        {sampleRoute.region}
                      </span>
                    </div>
                    <div className="mb-5">
                      <p className="text-xs mb-2" style={{ color: "var(--color-on-surface-variant)" }}>行程亮点</p>
                      <div className="flex flex-wrap gap-2">
                        {sampleRoute.highlights.slice(0, 4).map((h) => (
                          <span key={h} className="text-xs px-2 py-1 rounded-full" style={{ background: "var(--color-surface-container)", color: "var(--color-on-surface-variant)" }}>
                            {h}
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-xs mb-4" style={{ color: "var(--color-on-surface-variant)" }}>
                      起价 <span className="text-xl font-bold" style={{ color: "var(--color-primary)" }}>¥{sampleRoute.priceFrom.toLocaleString()}</span> /人起
                    </p>
                    <Link
                      href="/planner"
                      className="block text-center py-3 rounded-full text-sm font-semibold transition-all hover:scale-[1.02]"
                      style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
                    >
                      定制此行程
                    </Link>
                  </div>
                </div>
              </div>

              {/* Timeline */}
              <div className="lg:col-span-8 space-y-4">
                {sampleDays.map((day, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold"
                        style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
                      >
                        {day.day}
                      </div>
                      {idx < sampleDays.length - 1 && (
                        <div className="w-px flex-1 mt-2" style={{ background: "var(--color-outline-variant)" }} />
                      )}
                    </div>
                    <div className="pb-6 flex-1">
                      <div className="rounded-xl p-5" style={{ background: "var(--color-surface-container-low)", border: "1px solid var(--color-outline-variant)" }}>
                        <h4 className="font-bold mb-2" style={{ color: "var(--color-on-surface)" }}>{day.title}</h4>
                        <p className="text-sm leading-relaxed mb-3" style={{ color: "var(--color-on-surface-variant)" }}>{day.description}</p>
                        {day.highlights?.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {day.highlights.map((h) => (
                              <span key={h} className="text-xs flex items-center gap-1" style={{ color: "var(--color-secondary)" }}>
                                <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>circle</span>
                                {h}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── Top Attractions ── */}
      <section className="py-24" style={{ background: "var(--color-surface-container-low)" }}>
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: "var(--color-secondary)" }}>必游之地</p>
            <h2 className="text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
              爱尔兰顶级景点
            </h2>
          </div>
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: "repeat(4, 1fr)",
              gridAutoRows: "220px",
            }}
          >
            {ATTRACTIONS.map((a) => (
              <div
                key={a.name}
                className="relative rounded-2xl overflow-hidden card-hover cursor-pointer"
                style={{ gridRow: a.tall ? "span 2" : "span 1" }}
              >
                <Image src={a.img} alt={a.name} fill className="object-cover" />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(0,50,21,0.85) 0%, transparent 55%)" }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-bold text-white text-sm">{a.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.7)" }}>{a.region}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Extended Destinations ── */}
      <section className="py-24" style={{ background: "var(--color-surface)" }}>
        <div className="container-site">
          <div
            className="rounded-3xl p-10 lg:p-14"
            style={{ background: "var(--color-primary)" }}
          >
            <div className="text-center mb-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: "var(--color-inverse-primary)" }}>延伸旅程</p>
              <h2 className="text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "#ffffff" }}>
                从爱尔兰出发，探索更多
              </h2>
              <p className="mt-4 text-base" style={{ color: "rgba(239,242,235,0.7)" }}>
                将爱尔兰与周边国家串联，打造难忘的欧洲深度之旅
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {DESTINATIONS.map((d) => (
                <Link
                  key={d.title}
                  href="/inspiration"
                  className="rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02]"
                  style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  <p className="text-3xl mb-4">{d.flag}</p>
                  <h3 className="font-bold text-white mb-2" style={{ fontFamily: "var(--font-serif)" }}>{d.title}</h3>
                  <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(239,242,235,0.65)" }}>{d.desc}</p>
                  <span className="text-xs font-semibold px-3 py-1.5 rounded-full" style={{ background: "rgba(147,214,160,0.15)", color: "var(--color-inverse-primary)" }}>
                    {d.days}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Golf Banner ── */}
      <section className="relative overflow-hidden" style={{ height: "480px" }}>
        <Image
          src="https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1600&q=80"
          alt="高尔夫球场"
          fill
          className="object-cover"
          priority={false}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(0,50,21,0.92) 0%, rgba(0,50,21,0.5) 50%, transparent 100%)" }} />
        <div className="container-site relative h-full flex items-center">
          <div className="max-w-lg">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: "var(--color-inverse-primary)" }}>高尔夫专线</p>
            <h2 className="text-4xl font-bold mb-5 text-white" style={{ fontFamily: "var(--font-serif)" }}>
              全球最美球场，
              <br />就在爱尔兰
            </h2>
            <p className="text-base mb-6" style={{ color: "rgba(239,242,235,0.8)" }}>
              爱尔兰是高尔夫球的发源地之一，拥有超过400座球场。
              私人预约TOP级别球场，配备专业球童，无需排队。
            </p>
            <div className="flex flex-wrap gap-6 mb-8">
              {[["400+", "球场"], ["TOP10", "全球排名"], ["私人预约", "专属服务"]].map(([n, l]) => (
                <div key={l}>
                  <p className="text-xl font-bold text-white">{n}</p>
                  <p className="text-xs" style={{ color: "rgba(239,242,235,0.6)" }}>{l}</p>
                </div>
              ))}
            </div>
            <Link
              href="/golf"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold transition-all hover:scale-[1.02]"
              style={{ background: "var(--color-gold)", color: "var(--color-on-gold)" }}
            >
              探索高尔夫专线
              <span className="material-symbols-outlined text-base">golf_course</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Trust ── */}
      <section className="py-24" style={{ background: "var(--color-surface-container-low)" }}>
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: "var(--color-secondary)" }}>服务背书</p>
            <h2 className="text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
              真实案例，有目共睹
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Cases */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { client: "中国驻爱使馆", service: "外交官员接待车队", year: "2023", icon: "gavel" },
                { client: "欧洲商务峰会", service: "VIP包车服务", year: "2023", icon: "business_center" },
                { client: "央视海外拍摄组", service: "专属摄制团队用车", year: "2022", icon: "videocam" },
              ].map((c) => (
                <div
                  key={c.client}
                  className="rounded-2xl p-6 card-hover"
                  style={{ background: "var(--color-surface-container-low)", border: "1px solid var(--color-outline-variant)" }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--color-primary-container)" }}>
                    <span className="material-symbols-outlined text-xl" style={{ color: "var(--color-inverse-primary)", fontVariationSettings: "'FILL' 1" }}>{c.icon}</span>
                  </div>
                  <p className="font-bold text-sm mb-1" style={{ color: "var(--color-on-surface)" }}>{c.client}</p>
                  <p className="text-xs mb-3" style={{ color: "var(--color-on-surface-variant)" }}>{c.service}</p>
                  <span className="text-xs px-2 py-1 rounded-full" style={{ background: "var(--color-surface-container)", color: "var(--color-on-surface-variant)" }}>{c.year}</span>
                </div>
              ))}
            </div>
            {/* Fleet */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden relative h-60 lg:h-full min-h-[200px] mb-4">
                <Image src="https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80" alt="豪华车队" fill className="object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,50,21,0.7) 0%, transparent 50%)" }} />
                <div className="absolute bottom-4 left-4">
                  <p className="text-white font-bold">豪华专属车队</p>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.75)" }}>奔驰 V 级 · 宝马 7 系 · 凯迪拉克 Escalade</p>
                </div>
              </div>
              <Link
                href="/trust"
                className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all hover:scale-[1.01]"
                style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
              >
                查看完整服务案例
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Reviews ── */}
      <section className="py-24" style={{ background: "var(--color-surface)" }}>
        <div className="container-site">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.2em] mb-3" style={{ color: "var(--color-secondary)" }}>客户评价</p>
            <h2 className="text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
              来自真实旅客的声音
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((r) => (
              <div
                key={r.name}
                className="rounded-2xl p-7 card-hover"
                style={{ background: "var(--color-surface-container-low)", border: "1px solid var(--color-outline-variant)" }}
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: r.stars }).map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-sm" style={{ color: "var(--color-gold)", fontVariationSettings: "'FILL' 1" }}>star</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--color-on-surface-variant)" }}>
                  &ldquo;{r.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                    style={{ background: "var(--color-primary-container)", color: "var(--color-on-primary-container)" }}
                  >
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold" style={{ color: "var(--color-on-surface)" }}>{r.name}</p>
                    <p className="text-xs" style={{ color: "var(--color-on-surface-variant)" }}>{r.city} · {r.trip}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Planner CTA ── */}
      <section className="py-24" style={{ background: "var(--color-surface-container-low)" }}>
        <div className="container-site">
          <div className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-2" style={{ background: "var(--color-surface-container)" }}>
            <div className="p-10 lg:p-14 flex flex-col justify-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: "var(--color-secondary)" }}>开始规划</p>
              <h2 className="text-4xl font-bold mb-5" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
                告诉我们你的理想旅行
              </h2>
              <p className="text-base leading-relaxed mb-8" style={{ color: "var(--color-on-surface-variant)" }}>
                填写简单信息，我们的爱尔兰专家顾问将在 24 小时内为您制定专属方案，完全免费，无需承诺。
              </p>
              <div className="flex flex-wrap gap-4">
                {["全程中文服务", "本地直营", "免费规划", "24h响应"].map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center gap-1.5 text-sm"
                    style={{ color: "var(--color-on-surface-variant)" }}
                  >
                    <span className="material-symbols-outlined text-sm" style={{ color: "var(--color-primary)", fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-10 lg:p-14 flex items-center" style={{ background: "var(--color-surface-container-low)" }}>
              <PlannerWidget />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

// ── RouteCard subcomponent ──
const ROUTE_IMAGES: Record<string, string> = {
  "ireland-classic-7": "https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=800&q=80",
  "ireland-golf-7": "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80",
  "ireland-scotland-10": "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800&q=80",
  "castle-honeymoon-5": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  "iceland-aurora-8": "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800&q=80",
  "dingle-kerry-5": "https://images.unsplash.com/photo-1490077476659-095159692ab5?w=800&q=80",
  "family-farm-8": "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=80",
  "norway-fjord-10": "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
  "culture-food-7": "https://images.unsplash.com/photo-1548702899-0d606c5e7304?w=800&q=80",
  "galway-connemara-6": "https://images.unsplash.com/photo-1590012914597-c7b69c4bfd6b?w=800&q=80",
};

type RouteData = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  duration: number;
  category: string;
  region: string;
  priceFrom: number;
  highlights: string[];
  isHot: boolean;
  isNew: boolean;
  isGolf: boolean;
};

function RouteCard({ route, index, large = false }: { route: RouteData; index: number; large?: boolean }) {
  const img = ROUTE_IMAGES[route.slug] ?? `https://picsum.photos/seed/${route.slug}/800/600`;
  const badge = route.isHot ? "HOT" : route.isNew ? "NEW" : route.isGolf ? "GOLF" : `TOP ${String(index + 1).padStart(2, "0")}`;
  const badgeColor = route.isHot ? "var(--color-gold)" : route.isGolf ? "#1a6b3a" : "rgba(255,255,255,0.25)";

  return (
    <Link href={`/routes/${route.slug}`} className={`relative block rounded-2xl overflow-hidden card-hover group ${large ? "h-[360px] md:h-[460px]" : "h-[200px] md:h-[215px]"}`}>
      <Image src={img} alt={route.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,30,10,0.85) 0%, rgba(0,30,10,0.2) 50%, transparent 100%)" }} />
      {/* Badge */}
      <div className="absolute top-4 left-4">
        <span
          className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded"
          style={{ background: badgeColor, color: route.isHot || route.isNew ? "var(--color-on-gold)" : "#fff", backdropFilter: !route.isHot && !route.isNew ? "blur(4px)" : undefined }}
        >
          {badge}
        </span>
      </div>
      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <p className="text-xs mb-1 font-medium" style={{ color: "rgba(255,255,255,0.65)" }}>
          {route.duration}天 · {route.region}
        </p>
        <h3 className={`font-bold text-white ${large ? "text-xl" : "text-base"}`} style={{ fontFamily: "var(--font-serif)" }}>
          {route.title}
        </h3>
        {large && route.subtitle && (
          <p className="text-sm mt-1" style={{ color: "rgba(255,255,255,0.7)" }}>{route.subtitle}</p>
        )}
        <div className="flex items-center justify-between mt-3">
          <p className="text-sm">
            <span style={{ color: "rgba(255,255,255,0.65)" }}>起价 </span>
            <span className="font-bold text-white">¥{route.priceFrom.toLocaleString()}</span>
          </p>
          <span className="material-symbols-outlined text-sm" style={{ color: "rgba(255,255,255,0.7)" }}>arrow_forward</span>
        </div>
      </div>
    </Link>
  );
}
