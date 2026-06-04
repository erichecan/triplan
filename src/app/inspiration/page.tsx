import Link from "next/link";

export const metadata = { title: "旅行灵感 | Eire Elite" };

const ROUTES = [
  {
    slug: "ireland-classic-7-days",
    name: "爱尔兰经典环岛7日",
    badge: "🔥 最热门",
    badgeColor: "#dc2626",
    duration: "7天6夜",
    price: "¥16,800",
    rating: 4.9,
    category: "爱尔兰本岛",
    img: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=600&q=80",
  },
  {
    slug: "kerry-dingle-5-days",
    name: "凯里环·丁格尔半岛5日",
    badge: null,
    badgeColor: "",
    duration: "5天4夜",
    price: "¥11,500",
    rating: 4.8,
    category: "爱尔兰本岛",
    img: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=600&q=80",
  },
  {
    slug: "ireland-scotland-10-days",
    name: "爱尔兰+苏格兰双岛10日",
    badge: "✦ 新上线",
    badgeColor: "#7c3aed",
    duration: "10天9夜",
    price: "¥23,800",
    rating: 4.9,
    category: "跨国组合",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80",
  },
  {
    slug: "golf-pilgrimage-7-days",
    name: "爱尔兰顶级球场7日巡礼",
    badge: "⛳ 高尔夫",
    badgeColor: "#854d0e",
    duration: "7天6夜",
    price: "¥38,000",
    rating: 5.0,
    category: "高尔夫专线",
    img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=80",
  },
  {
    slug: "iceland-aurora-8-days",
    name: "冰岛极光·火山8日环岛",
    badge: null,
    badgeColor: "",
    duration: "8天7夜",
    price: "¥28,500",
    rating: 4.8,
    category: "冰岛·北欧",
    img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600&q=80",
  },
  {
    slug: "castle-honeymoon-5-days",
    name: "爱尔兰城堡蜜月5日",
    badge: "💑 蜜月专属",
    badgeColor: "#be185d",
    duration: "5天4夜",
    price: "¥42,000",
    rating: 4.9,
    category: "爱尔兰本岛",
    img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=600&q=80",
  },
  {
    slug: "ireland-england-9-days",
    name: "爱尔兰+英格兰双城9日",
    badge: null,
    badgeColor: "",
    duration: "9天8夜",
    price: "¥21,500",
    rating: 4.7,
    category: "跨国组合",
    img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80",
  },
  {
    slug: "galway-connemara-6-days",
    name: "戈尔韦·康尼马拉荒野6日",
    badge: null,
    badgeColor: "",
    duration: "6天5夜",
    price: "¥14,200",
    rating: 4.8,
    category: "爱尔兰本岛",
    img: "https://images.unsplash.com/photo-1599754399735-9de88b4fdcc6?w=600&q=80",
  },
  {
    slug: "norway-fjord-10-days",
    name: "挪威峡湾·极光10日深度",
    badge: null,
    badgeColor: "",
    duration: "10天9夜",
    price: "¥32,000",
    rating: 4.9,
    category: "冰岛·北欧",
    img: "https://images.unsplash.com/photo-1531767153862-89571f0ee6b4?w=600&q=80",
  },
  {
    slug: "ireland-family-8-days",
    name: "爱尔兰亲子农庄体验8日",
    badge: "👨‍👩‍👧 亲子",
    badgeColor: "#0369a1",
    duration: "8天7夜",
    price: "¥18,500",
    rating: 4.8,
    category: "爱尔兰本岛",
    img: "https://images.unsplash.com/photo-1471116109566-f805a2e4c4b4?w=600&q=80",
  },
];

const CATEGORIES = ["全部路线", "爱尔兰本岛", "英国·苏格兰", "冰岛·北欧", "跨国组合", "高尔夫专线", "城堡蜜月"];

const THEMES = [
  {
    icon: "favorite",
    title: "蜜月之旅",
    desc: "城堡入住·私人晚宴·惊喜定制",
    count: "18条路线",
    color: "#be185d",
    img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80",
  },
  {
    icon: "family_restroom",
    title: "亲子家庭",
    desc: "农场体验·城堡探秘·海豚湾",
    count: "24条路线",
    color: "#0369a1",
    img: "https://images.unsplash.com/photo-1471116109566-f805a2e4c4b4?w=600&q=80",
  },
  {
    icon: "golf_course",
    title: "高尔夫朝圣",
    desc: "300+球场·世界百强·专属球车",
    count: "32条路线",
    color: "#854d0e",
    img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=80",
  },
  {
    icon: "local_bar",
    title: "文化美食深度",
    desc: "威士忌蒸馏厂·古堡酒宴·传统音乐",
    count: "21条路线",
    color: "#92400e",
    img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&q=80",
  },
];

const DESTINATIONS = [
  { name: "都柏林", count: 36, img: "https://images.unsplash.com/photo-1549918864-48ac978761a4?w=400&q=80" },
  { name: "戈尔韦", count: 28, img: "https://images.unsplash.com/photo-1599754399735-9de88b4fdcc6?w=400&q=80" },
  { name: "科克·凯里", count: 22, img: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=400&q=80" },
  { name: "北爱尔兰", count: 19, img: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=400&q=80" },
  { name: "苏格兰", count: 24, img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80" },
  { name: "冰岛·北欧", count: 31, img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&q=80" },
];

const DIARIES = [
  {
    avatar: "陈",
    name: "陈女士·上海",
    time: "2024年5月 · 蜜月之旅",
    route: "爱尔兰城堡蜜月5日",
    quote: "艾什福德城堡简直超出了我的所有想象，我们住在王室套房，晚餐是烛光古堡宴，窗外是科里布湖的晚霞——这是我见过最美的婚礼旅行。",
    img: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80",
    avatarStyle: { background: "var(--color-secondary-container)", color: "var(--color-on-secondary-container)" },
  },
  {
    avatar: "张",
    name: "张先生·北京",
    time: "2024年7月 · 家庭游",
    route: "爱尔兰经典环岛7日",
    quote: "巨人堤道的时候女儿说'爸爸这是哪里呀，是魔法世界吗？'那个时刻我真的很感动。司机Kevin普通话很好，一路讲解得非常专业，比国内旅行团好太多了。",
    img: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=600&q=80",
    avatarStyle: { background: "var(--color-primary-container)", color: "var(--color-inverse-primary)" },
  },
  {
    avatar: "王",
    name: "王总·深圳",
    time: "2024年9月 · 高尔夫",
    route: "高尔夫球场7日",
    quote: "皇家波特拉什是我打过最美的球场。站在第16洞往海里看，我觉得这辈子值了。帮我们预定的caddy是本地老师傅，对每个洞都如数家珍，这才是真正的高尔夫朝圣。",
    img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=600&q=80",
    avatarStyle: { background: "var(--color-surface-container-high)", color: "var(--color-on-surface)" },
  },
];

export default function InspirationPage() {
  return (
    <main className="min-h-screen" style={{ background: "var(--color-surface)" }}>

      {/* Hero */}
      <section className="relative flex flex-col items-start justify-end pt-28 pb-14 min-h-[580px] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
          alt="爱尔兰风光"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,20,8,0.55) 0%, rgba(0,20,8,0.75) 100%)" }} />
        <div className="container-site relative z-10 w-full">
          <span
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold tracking-[0.12em] uppercase mb-5"
            style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "var(--color-inverse-primary)" }}
          >
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>explore</span>
            精选真实旅客路线 · 持续更新
          </span>
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4 max-w-2xl" style={{ fontFamily: "var(--font-serif)", lineHeight: 1.2 }}>
            别人都去了哪里？
          </h1>
          <p className="text-lg mb-8 max-w-xl" style={{ color: "rgba(255,255,255,0.75)" }}>
            200+ 真实路线，来自已出行旅客的亲身验证。无论你是第一次来爱尔兰，还是想探索更深的欧洲角落。
          </p>

          {/* Search bar */}
          <div
            className="flex items-center gap-0 rounded-2xl overflow-hidden max-w-2xl mb-6"
            style={{ background: "rgba(255,255,255,0.95)", boxShadow: "0 8px 32px rgba(0,0,0,0.2)" }}
          >
            <div className="flex items-center gap-3 flex-1 px-5 py-4">
              <span className="material-symbols-outlined text-xl" style={{ color: "var(--color-on-surface-variant)" }}>search</span>
              <input
                type="text"
                placeholder="搜索路线、目的地、主题…"
                readOnly
                className="flex-1 text-sm outline-none bg-transparent"
                style={{ color: "var(--color-on-surface)" }}
              />
            </div>
            <div className="w-px h-8 self-center" style={{ background: "var(--color-outline-variant)" }} />
            <div className="flex items-center gap-2 px-5 py-4" style={{ color: "var(--color-on-surface-variant)" }}>
              <span className="material-symbols-outlined text-xl">calendar_month</span>
              <span className="text-sm hidden sm:inline">出发时间</span>
            </div>
            <button
              className="flex items-center gap-2 px-6 py-4 text-sm font-semibold"
              style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
            >
              <span className="material-symbols-outlined text-base">search</span>
              <span className="hidden sm:inline">搜索</span>
            </button>
          </div>

          {/* Quick tags */}
          <div className="flex flex-wrap gap-2">
            {["7天环岛", "爱尔兰+苏格兰", "蜜月之旅", "亲子游", "高尔夫"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all hover:scale-105"
                style={{ background: "rgba(255,255,255,0.15)", border: "1px solid rgba(255,255,255,0.25)", color: "white" }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section style={{ background: "var(--color-primary)" }}>
        <div className="container-site py-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "200+", label: "精选路线" },
              { num: "8", label: "目的地" },
              { num: "3–21天", label: "行程跨度" },
              { num: "全程", label: "中文服务" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl font-bold" style={{ color: "var(--color-inverse-primary)", fontFamily: "var(--font-serif)" }}>{s.num}</div>
                <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.6)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Route Grid */}
      <section className="py-20">
        <div className="container-site">
          <div className="mb-10">
            <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-secondary)" }}>ALL ROUTES</p>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6" style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}>
              精选路线
            </h2>

            {/* Category tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
              {CATEGORIES.map((cat, i) => (
                <span
                  key={cat}
                  className="shrink-0 px-4 py-2 rounded-full text-sm font-medium cursor-pointer whitespace-nowrap transition-all"
                  style={{
                    background: i === 0 ? "var(--color-primary)" : "var(--color-surface-container)",
                    color: i === 0 ? "var(--color-on-primary)" : "var(--color-on-surface-variant)",
                    border: i === 0 ? "none" : "1px solid var(--color-outline-variant)",
                  }}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {ROUTES.map((route) => (
              <Link
                key={route.slug}
                href={`/routes/${route.slug}`}
                className="group block rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                style={{ background: "var(--color-surface-container-low)" }}
              >
                <div className="relative overflow-hidden" style={{ paddingBottom: "62%" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={route.img}
                    alt={route.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.6))" }} />
                  {route.badge && (
                    <div className="absolute top-3 left-3">
                      <span
                        className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
                        style={{ background: route.badgeColor }}
                      >
                        {route.badge}
                      </span>
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 right-3">
                    <div className="flex items-center gap-1 text-white/80 text-xs mb-1">
                      <span className="material-symbols-outlined text-sm">schedule</span>
                      {route.duration}
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm mb-2 leading-snug" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-serif)" }}>
                    {route.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: "var(--color-surface-container)", color: "var(--color-on-surface-variant)", border: "1px solid var(--color-outline-variant)" }}>
                      {route.category}
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="material-symbols-outlined text-sm" style={{ color: "#f59e0b", fontVariationSettings: "'FILL' 1" }}>star</span>
                      <span className="text-xs font-semibold" style={{ color: "var(--color-on-surface)" }}>{route.rating}</span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3" style={{ borderTop: "1px solid var(--color-outline-variant)" }}>
                    <span className="text-lg font-bold" style={{ color: "var(--color-primary)", fontFamily: "var(--font-serif)" }}>{route.price}</span>
                    <span className="text-xs ml-1" style={{ color: "var(--color-on-surface-variant)" }}>起/人</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-semibold transition-all hover:scale-[1.02]"
              style={{ border: "1.5px solid var(--color-outline)", color: "var(--color-on-surface-variant)" }}
            >
              加载更多路线
              <span className="material-symbols-outlined text-base">expand_more</span>
            </button>
          </div>
        </div>
      </section>

      {/* Featured — 中国旅客最爱 */}
      <section className="py-20 relative overflow-hidden" style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, #004b23 100%)" }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)", backgroundSize: "32px 32px" }} />
        <div className="container-site relative z-10">
          <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-inverse-primary)" }}>MOST POPULAR</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-3" style={{ fontFamily: "var(--font-serif)" }}>中国旅客最爱</h2>
          <p className="text-base mb-10" style={{ color: "rgba(255,255,255,0.65)" }}>每年超2000人选择的路线</p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Large card */}
            <Link
              href={`/routes/${ROUTES[0].slug}`}
              className="group block rounded-2xl overflow-hidden transition-all hover:scale-[1.01]"
              style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)" }}
            >
              <div className="relative" style={{ paddingBottom: "60%" }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ROUTES[0].img}
                  alt={ROUTES[0].name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.7))" }} />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded-full font-bold text-white" style={{ background: "#dc2626" }}>🔥 最热门</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-serif)" }}>{ROUTES[0].name}</h3>
                  <div className="flex items-center gap-3 text-white/80 text-xs">
                    <span>{ROUTES[0].duration}</span>
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1", color: "#f59e0b" }}>star</span>
                    <span>{ROUTES[0].rating}</span>
                  </div>
                </div>
              </div>
              <div className="p-5 flex items-center justify-between">
                <div>
                  <div className="flex -space-x-2 mb-2">
                    {["陈", "张", "李"].map((a) => (
                      <div key={a} className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white" style={{ background: "var(--color-primary-container)", border: "2px solid rgba(255,255,255,0.3)" }}>{a}</div>
                    ))}
                  </div>
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>486位旅客已完成此行程</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-white" style={{ fontFamily: "var(--font-serif)" }}>{ROUTES[0].price}</div>
                  <div className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>起/人</div>
                </div>
              </div>
            </Link>

            {/* Right list */}
            <div className="space-y-4">
              {[
                { slug: ROUTES[0].slug, rank: 1, name: "爱尔兰经典环岛7日都柏林深度游", price: "¥16,800", rating: 4.9, reviews: 312 },
                { slug: ROUTES[2].slug, rank: 2, name: "爱尔兰+苏格兰双岛10日联游", price: "¥23,800", rating: 4.9, reviews: 198 },
                { slug: ROUTES[3].slug, rank: 3, name: "爱尔兰顶级球场7日朝圣", price: "¥38,000", rating: 5.0, reviews: 87 },
              ].map((item) => (
                <Link
                  key={item.rank}
                  href={`/routes/${item.slug}`}
                  className="group flex items-center gap-4 p-4 rounded-2xl transition-all hover:scale-[1.01]"
                  style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold shrink-0" style={{ background: "rgba(255,255,255,0.15)", color: "var(--color-inverse-primary)", fontFamily: "var(--font-serif)" }}>
                    {item.rank}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{item.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1", color: "#f59e0b" }}>star</span>
                      <span className="text-xs" style={{ color: "rgba(255,255,255,0.65)" }}>{item.rating} · {item.reviews}条评价</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-bold text-white text-sm">{item.price}</div>
                    <div className="text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>起/人</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Themed Collections */}
      <section className="py-20" style={{ background: "var(--color-surface)" }}>
        <div className="container-site">
          <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-secondary)" }}>THEMED COLLECTIONS</p>
          <h2 className="text-3xl lg:text-4xl font-bold mb-10" style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}>
            按主题探索
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {THEMES.map((theme) => (
              <div
                key={theme.title}
                className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-xl hover:-translate-y-1"
                style={{ aspectRatio: "3/4" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={theme.img}
                  alt={theme.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.75) 70%)" }} />
                <div className="absolute inset-0 flex flex-col justify-end p-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: theme.color }}>
                    <span className="material-symbols-outlined text-white text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>{theme.icon}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-1" style={{ fontFamily: "var(--font-serif)" }}>{theme.title}</h3>
                  <p className="text-xs mb-2" style={{ color: "rgba(255,255,255,0.7)" }}>{theme.desc}</p>
                  <span className="text-xs font-semibold" style={{ color: "rgba(255,255,255,0.5)" }}>{theme.count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destination Grid */}
      <section className="py-20" style={{ background: "var(--color-surface-container-low)" }}>
        <div className="container-site">
          <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-secondary)" }}>BY DESTINATION</p>
          <h2 className="text-3xl lg:text-4xl font-bold mb-10" style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}>
            按目的地浏览
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {DESTINATIONS.map((dest) => (
              <div
                key={dest.name}
                className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all hover:shadow-xl hover:-translate-y-1"
                style={{ aspectRatio: "1" }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dest.img}
                  alt={dest.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.65) 100%)" }} />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="text-white font-semibold text-sm" style={{ fontFamily: "var(--font-serif)" }}>{dest.name}</div>
                  <div className="text-xs" style={{ color: "rgba(255,255,255,0.6)" }}>{dest.count}条路线</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Diaries */}
      <section className="py-20" style={{ background: "var(--color-surface)" }}>
        <div className="container-site">
          <div className="flex items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-secondary)" }}>REAL TRAVEL STORIES</p>
              <h2 className="text-3xl lg:text-4xl font-bold mb-2" style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}>
                旅客真实游记
              </h2>
              <p className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>不是广告稿，是真实的旅行感受</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DIARIES.map((diary) => (
              <div
                key={diary.name}
                className="rounded-2xl overflow-hidden"
                style={{ background: "var(--color-surface-container-lowest)", border: "1px solid var(--color-outline-variant)" }}
              >
                <div className="relative overflow-hidden" style={{ paddingBottom: "56%" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={diary.img} alt="" className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.5), transparent)" }} />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm" style={diary.avatarStyle}>{diary.avatar}</div>
                    <div>
                      <div className="text-white text-xs font-semibold">{diary.name}</div>
                      <div className="text-xs" style={{ color: "rgba(255,255,255,0.7)" }}>{diary.time}</div>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <span className="inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-3" style={{ background: "var(--color-surface-container)", color: "var(--color-primary)" }}>
                    {diary.route}
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-on-surface-variant)", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                    &ldquo;{diary.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-1 mt-3">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span key={s} className="material-symbols-outlined text-sm" style={{ color: "#f59e0b", fontVariationSettings: "'FILL' 1" }}>star</span>
                    ))}
                    <span className="text-xs ml-1" style={{ color: "var(--color-on-surface-variant)" }}>5.0</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden" style={{ background: "var(--color-primary)" }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5" style={{ background: "var(--color-inverse-primary)", transform: "translate(33%, -33%)" }} />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5" style={{ background: "var(--color-secondary)", transform: "translate(-33%, 33%)" }} />
        <div className="container-site text-center relative z-10">
          <span
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold tracking-[0.12em] mb-6"
            style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "var(--color-inverse-primary)" }}
          >
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>support_agent</span>
            都柏林本地团队 · 全程中文
          </span>
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-serif)" }}>
            看好了路线？<br />让我们来帮你实现。
          </h2>
          <p className="text-base mb-10 max-w-xl mx-auto" style={{ color: "rgba(255,255,255,0.75)" }}>
            我们不是国内的中间商，我们就在爱尔兰本地。选好路线，填写你的出发时间和人数，3小时内我们给你发正式报价。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/planner"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all hover:scale-[1.02]"
              style={{ background: "var(--color-inverse-primary)", color: "var(--color-primary)" }}
            >
              <span className="material-symbols-outlined text-xl">edit_note</span>
              开始定制我的行程
            </Link>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-base transition-all hover:scale-[1.01]"
              style={{ border: "2px solid rgba(255,255,255,0.4)", color: "white" }}
            >
              <span className="material-symbols-outlined text-xl">chat</span>
              加微信咨询顾问
            </a>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mt-12 text-xs" style={{ color: "rgba(255,255,255,0.5)" }}>
            {[
              { icon: "verified", text: "中国大使馆指定接待" },
              { icon: "local_taxi", text: "都柏林本地直营车队" },
              { icon: "star", text: "小红书4.9分 · 2000+评价" },
              { icon: "support_agent", text: "3小时内响应报价" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-base" style={{ color: "var(--color-inverse-primary)", fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
