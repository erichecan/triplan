import Link from "next/link";

export const metadata = { title: "认识爱尔兰 | Eire Elite" };

const WHY_CARDS = [
  {
    icon: "landscape",
    title: "绝美自然风光",
    desc: "莫赫悬崖、凯里之路、科内马拉荒野——每一片风景，都像是上帝遗忘在人间的调色板。",
    img: "https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=800&q=80",
  },
  {
    icon: "castle",
    title: "深厚历史文化",
    desc: "400余座城堡散落全岛，三一学院收藏千年古经《凯尔经》，凯尔特文明在这里从未消失。",
    img: "https://images.unsplash.com/photo-1504198322253-cfa87a0ff25f?w=800&q=80",
  },
  {
    icon: "local_bar",
    title: "威士忌与美食",
    desc: "爱尔兰威士忌是全球增长最快的烈酒品类。科克英格兰市场、戈尔韦生蚝节，让味蕾也完成一次旅行。",
    img: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?w=800&q=80",
  },
  {
    icon: "golf_course",
    title: "世界高尔夫圣地",
    desc: "拥有全球最多的天然Links球场，爱尔兰公开赛、Royal Portrush……每位球迷的朝圣地。",
    img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80",
  },
];

const REGIONS = [
  {
    name: "Leinster · 伦斯特",
    title: "都柏林与东部海岸",
    desc: "首都都柏林是起点。三一学院、格拉夫顿街、健力士酒厂，再向南是威克洛山的森林秘境。",
    tags: ["都柏林", "威克洛", "格兰达洛修道院"],
    img: "https://images.unsplash.com/photo-1549918864-48ac978761a4?w=900&q=80",
  },
  {
    name: "Munster · 芒斯特",
    title: "凯里之路与科克",
    desc: "Ring of Kerry是爱尔兰最著名的环形公路。布拉尼城堡、基拉尼国家公园，此地是自驾最密集的地区。",
    tags: ["凯里之路", "科克", "布拉尼城堡"],
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
  },
  {
    name: "Connaught · 康诺特",
    title: "莫赫悬崖与戈尔韦",
    desc: "西部是爱尔兰最狂野的灵魂所在。莫赫悬崖的震撼、阿伦群岛的孤寂、科内马拉的荒凉之美。",
    tags: ["莫赫悬崖", "戈尔韦", "阿伦群岛"],
    img: "https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=900&q=80",
  },
  {
    name: "Ulster · 阿尔斯特",
    title: "北爱尔兰与巨人堤道",
    desc: "《权力的游戏》外景地、巨人堤道世界遗产、贝尔法斯特泰坦尼克博物馆——北方有截然不同的历史厚度。",
    tags: ["巨人堤道", "贝尔法斯特", "黑暗树篱"],
    img: "https://images.unsplash.com/photo-1569017388730-020b5f80a004?w=900&q=80",
  },
];

const ATTRACTIONS = [
  { name: "莫赫悬崖", en: "Cliffs of Moher", region: "康诺特", desc: "214米高，延伸14公里，爱尔兰最具代表性的自然奇观。", img: "https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=600&q=80" },
  { name: "巨人堤道", en: "Giant's Causeway", region: "阿尔斯特", desc: "4万根玄武岩石柱，UNESCO世界遗产，北爱尔兰绝对地标。", img: "https://images.unsplash.com/photo-1569017388730-020b5f80a004?w=600&q=80" },
  { name: "凯里之路", en: "Ring of Kerry", region: "芒斯特", desc: "179公里环形公路，穿越湖泊、海湾与山峰，自驾必打卡。", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
  { name: "三一学院", en: "Trinity College Dublin", region: "伦斯特", desc: "都柏林最古老的大学，珍藏9世纪凯尔经手稿，长室图书馆惊艳无数。", img: "https://images.unsplash.com/photo-1549918864-48ac978761a4?w=600&q=80" },
  { name: "凯尔莫尔修道院", en: "Kylemore Abbey", region: "康诺特", desc: "湖畔的哥特式城堡修道院，科内马拉最上镜的存在。", img: "https://images.unsplash.com/photo-1504198322253-cfa87a0ff25f?w=600&q=80" },
  { name: "布拉尼城堡", en: "Blarney Castle", region: "芒斯特", desc: "传说亲吻城堡石头可获能言善辩之礼，每年百万游客到访。", img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80" },
  { name: "阿伦群岛", en: "Aran Islands", region: "康诺特", desc: "三座小岛，古石堡遗迹，最纯粹的爱尔兰语文化保留地。", img: "https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=600&q=80" },
  { name: "基拉尼国家公园", en: "Killarney National Park", region: "芒斯特", desc: "爱尔兰第一个国家公园，湖光山色，可骑马或乘Jaunting Car穿行。", img: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80" },
];

const SEASONS = [
  {
    season: "春季",
    months: "3月 — 5月",
    rating: "推荐 ★★★★",
    desc: "游客较少，价格合理，绿意盎然。圣帕特里克节（3月17日）是亲历爱尔兰文化最佳时机。",
    temp: "8–15°C",
    note: "偶有降雨",
    noteIcon: "water_drop",
    featured: false,
    icon: "local_florist",
  },
  {
    season: "夏季",
    months: "6月 — 8月",
    rating: "最佳季节 ★★★★★",
    desc: "日照时间最长，最适合自驾与徒步。戈尔韦艺术节、基尔肯尼艺术节令小城格外热闹。",
    temp: "15–20°C",
    note: "日照至晚10点",
    noteIcon: "schedule",
    featured: true,
    icon: "wb_sunny",
  },
  {
    season: "秋季",
    months: "9月 — 11月",
    rating: "推荐 ★★★★",
    desc: "金秋色彩壮观，人群渐散，各地节庆丰富。高尔夫球场视野极佳，价格开始下滑。",
    temp: "10–16°C",
    note: "多云间晴",
    noteIcon: "cloud",
    featured: false,
    icon: "forest",
  },
  {
    season: "冬季",
    months: "12月 — 2月",
    rating: "适合小众旅行 ★★★",
    desc: "圣诞氛围浓郁，酒吧文化最盛，城堡酒店性价比最高。适合偏爱宁静的旅行者。",
    temp: "4–10°C",
    note: "风大雨多",
    noteIcon: "thunderstorm",
    featured: false,
    icon: "ac_unit",
  },
];

export default function IrelandPage() {
  return (
    <main className="min-h-screen" style={{ background: "var(--color-surface)" }}>
      {/* Hero */}
      <section className="relative pt-16 overflow-hidden" style={{ minHeight: "75vh" }}>
        <div className="absolute inset-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1564221710304-0b37c8b9d729?w=1600&q=80"
            alt="爱尔兰风光"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(0deg, rgba(0,30,15,0.88) 0%, rgba(0,30,15,0.3) 50%, rgba(0,30,15,0.15) 100%)" }}
          />
        </div>
        <div
          className="relative z-10 container-site flex flex-col justify-end pb-16 md:pb-24"
          style={{ minHeight: "75vh" }}
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-px opacity-60" style={{ background: "var(--color-inverse-primary)" }} />
              <span
                className="text-xs font-semibold tracking-[0.15em] uppercase opacity-80"
                style={{ color: "var(--color-inverse-primary)" }}
              >
                Destination Guide · 目的地指南
              </span>
            </div>
            <h1
              className="font-bold text-white leading-tight mb-6"
              style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(44px, 6vw, 80px)", lineHeight: 1.15 }}
            >
              认识<br />爱尔兰
            </h1>
            <p className="text-lg font-light leading-relaxed mb-8 max-w-md" style={{ color: "rgba(174,242,187,0.85)" }}>
              大西洋边缘最后一片净土。绿色的山丘、古老的城堡、慷慨的人民，
              还有让人流连忘返的威士忌——这里的一切，都在等你亲自发现。
            </p>
            <div className="flex flex-wrap items-center gap-6">
              {[
                { icon: "public", text: "欧元区" },
                { icon: "schedule", text: "GMT / IST 时区" },
                { icon: "language", text: "英语为主" },
                { icon: "flight_land", text: "免签（持爱尔兰签证可入英国）" },
              ].map((f) => (
                <div key={f.text} className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-xl" style={{ color: "var(--color-inverse-primary)" }}>{f.icon}</span>
                  <span className="text-sm text-white opacity-80">{f.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: "var(--color-primary)" }}>
        <div className="container-site py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "70,273", unit: "km²", label: "国土面积" },
              { num: "510", unit: "万", label: "全国人口" },
              { num: "2,500", unit: "年", label: "凯尔特文明历史" },
              { num: "300", unit: "+", label: "高尔夫球场" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-serif)" }}>
                  {s.num}
                  <span className="text-xl" style={{ color: "var(--color-inverse-primary)" }}>{s.unit}</span>
                </div>
                <div className="text-xs font-medium tracking-wide" style={{ color: "var(--color-on-primary-container)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Ireland */}
      <section className="py-20">
        <div className="container-site">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px opacity-40" style={{ background: "var(--color-primary)" }} />
            <span className="text-xs font-bold tracking-[0.12em] uppercase" style={{ color: "var(--color-on-surface-variant)" }}>为什么选择爱尔兰</span>
          </div>
          <h2
            className="font-bold leading-tight mb-12"
            style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px, 4vw, 44px)", color: "var(--color-on-surface)" }}
          >
            欧洲最后一片<br />
            <span style={{ color: "var(--color-primary)" }}>真正未被过度开发的净土</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHY_CARDS.map((card) => (
              <div
                key={card.title}
                className="group rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                style={{ background: "var(--color-surface-container)" }}
              >
                <div className="h-48 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "var(--color-primary)" }}
                  >
                    <span className="material-symbols-outlined text-xl" style={{ color: "var(--color-on-primary)" }}>{card.icon}</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-2" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>{card.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-on-surface-variant)" }}>{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Four Regions */}
      <section className="py-20" style={{ background: "var(--color-surface-container-low)" }}>
        <div className="container-site">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px opacity-40" style={{ background: "var(--color-primary)" }} />
            <span className="text-xs font-bold tracking-[0.12em] uppercase" style={{ color: "var(--color-on-surface-variant)" }}>四大地区</span>
          </div>
          <h2
            className="font-bold leading-tight mb-3"
            style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px, 4vw, 44px)", color: "var(--color-on-surface)" }}
          >
            一个岛，<span style={{ color: "var(--color-primary)" }}>四种面孔</span>
          </h2>
          <p className="mb-12 max-w-xl leading-relaxed" style={{ color: "var(--color-on-surface-variant)" }}>
            爱尔兰分为四个省份，每个地区性格迥异。无论你想要繁华都市、荒野秘境还是古堡海湾，都能找到专属的那一片。
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {REGIONS.map((region) => (
              <div
                key={region.name}
                className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                style={{ height: 340 }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={region.img}
                  alt={region.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(0deg, rgba(0,30,15,0.9) 0%, rgba(0,30,15,0.15) 60%, transparent 100%)" }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-7">
                  <span
                    className="text-xs font-bold tracking-[0.1em] uppercase mb-2 block"
                    style={{ color: "var(--color-inverse-primary)" }}
                  >
                    {region.name}
                  </span>
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: "var(--font-serif)" }}>{region.title}</h3>
                  <p className="text-sm text-white opacity-75 leading-relaxed max-w-sm">{region.desc}</p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {region.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full text-white"
                        style={{ background: "rgba(255,255,255,0.15)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Attractions */}
      <section className="py-20">
        <div className="container-site">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px opacity-40" style={{ background: "var(--color-primary)" }} />
            <span className="text-xs font-bold tracking-[0.12em] uppercase" style={{ color: "var(--color-on-surface-variant)" }}>精选景点</span>
          </div>
          <h2
            className="font-bold leading-tight mb-10"
            style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px, 4vw, 44px)", color: "var(--color-on-surface)" }}
          >
            来了爱尔兰<br />
            <span style={{ color: "var(--color-primary)" }}>一定要去的地方</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {ATTRACTIONS.map((a) => (
              <div
                key={a.name}
                className="group rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
              >
                <div className="relative overflow-hidden" style={{ height: 200 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.img}
                    alt={a.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }} />
                  <div className="absolute bottom-3 left-3">
                    <span className="text-white text-xs font-bold">{a.region}</span>
                  </div>
                </div>
                <div className="p-4" style={{ background: "var(--color-surface-container)" }}>
                  <h3 className="font-semibold text-base mb-0.5" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>{a.name}</h3>
                  <p className="text-xs mb-2" style={{ color: "var(--color-on-surface-variant)" }}>{a.en}</p>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--color-on-surface-variant)" }}>{a.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Time to Visit */}
      <section className="py-20" style={{ background: "var(--color-surface-container-low)" }}>
        <div className="container-site">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px opacity-40" style={{ background: "var(--color-primary)" }} />
            <span className="text-xs font-bold tracking-[0.12em] uppercase" style={{ color: "var(--color-on-surface-variant)" }}>最佳旅行时间</span>
          </div>
          <h2
            className="font-bold leading-tight mb-12"
            style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px, 4vw, 44px)", color: "var(--color-on-surface)" }}
          >
            什么时候去<span style={{ color: "var(--color-primary)" }}>最合适？</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {SEASONS.map((s) => (
              <div
                key={s.season}
                className="rounded-2xl p-6"
                style={
                  s.featured
                    ? { background: "var(--color-primary-container)", border: "2px solid var(--color-primary)" }
                    : { background: "var(--color-surface-container)", border: "2px solid var(--color-secondary-container)" }
                }
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={s.featured ? { background: "var(--color-inverse-primary)" } : { background: "var(--color-secondary-container)" }}
                  >
                    <span
                      className="material-symbols-outlined text-xl"
                      style={s.featured ? { color: "var(--color-primary)" } : { color: "var(--color-on-secondary-container)" }}
                    >
                      {s.icon}
                    </span>
                  </div>
                  <div>
                    <div
                      className="font-semibold"
                      style={{ fontFamily: "var(--font-serif)", color: s.featured ? "var(--color-on-primary)" : "var(--color-on-surface)" }}
                    >
                      {s.season}
                    </div>
                    <div
                      className="text-xs"
                      style={{ color: s.featured ? "var(--color-on-primary-container)" : "var(--color-on-surface-variant)" }}
                    >
                      {s.months}
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <span
                    className="text-xs px-2.5 py-1 rounded-full font-semibold"
                    style={
                      s.featured
                        ? { background: "var(--color-inverse-primary)", color: "var(--color-primary)" }
                        : { background: "var(--color-secondary-container)", color: "var(--color-on-secondary-container)" }
                    }
                  >
                    {s.rating}
                  </span>
                </div>
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: s.featured ? "var(--color-on-primary-container)" : "var(--color-on-surface-variant)" }}
                >
                  {s.desc}
                </p>
                <div
                  className="text-xs space-y-1"
                  style={{ color: s.featured ? "var(--color-on-primary-container)" : "var(--color-on-surface-variant)" }}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base">thermostat</span>
                    气温 {s.temp}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-base">{s.noteIcon}</span>
                    {s.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practical Info */}
      <section className="py-20">
        <div className="container-site">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-px opacity-40" style={{ background: "var(--color-primary)" }} />
            <span className="text-xs font-bold tracking-[0.12em] uppercase" style={{ color: "var(--color-on-surface-variant)" }}>实用信息</span>
          </div>
          <h2
            className="font-bold leading-tight mb-12"
            style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(28px, 4vw, 44px)", color: "var(--color-on-surface)" }}
          >
            出发前须知
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: "flight", title: "入境签证", desc: "中国公民需申请爱尔兰签证（C类旅游签）。持有有效爱尔兰签证同时可入英国，一签两用极为方便。", badge: "重要" },
              { icon: "currency_exchange", title: "货币", desc: "爱尔兰（共和国）使用欧元（€）。北爱尔兰使用英镑（£）。主要景点均接受Visa/Mastercard刷卡。" },
              { icon: "directions_car", title: "交通出行", desc: "自驾是最推荐方式，靠左行驶。都柏林有DART轻轨和城市公交，城际可选爱尔兰铁路（Irish Rail）。" },
              { icon: "electrical_services", title: "电压插座", desc: "220V/50Hz，英式三脚插座（G型）。中国设备需携带转换插头。" },
              { icon: "sim_card", title: "网络通讯", desc: "Three Ireland、Vodafone、Eir三大运营商均有4G/5G覆盖。建议购买当地SIM卡，或开通国际漫游包。" },
              { icon: "local_hospital", title: "紧急联系", desc: "全国紧急电话：999或112。中国驻爱尔兰大使馆：+353-1-2601440。都柏林市区医疗资源充足。" },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl"
                style={{ background: "var(--color-surface-container-low)", border: "1px solid var(--color-outline-variant)" }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: "var(--color-primary-container)" }}
                  >
                    <span className="material-symbols-outlined text-xl" style={{ color: "var(--color-on-primary-container)" }}>{item.icon}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-base" style={{ color: "var(--color-on-surface)" }}>{item.title}</h4>
                      {item.badge && (
                        <span
                          className="text-xs px-2 py-0.5 rounded-full font-semibold"
                          style={{ background: "var(--color-secondary-container)", color: "var(--color-on-secondary-container)" }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--color-on-surface-variant)" }}>{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, #004b23 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "32px 32px" }}
        />
        <div className="container-site relative z-10 text-center">
          <h2
            className="text-3xl lg:text-4xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            准备好踏上这片绿色土地了吗？
          </h2>
          <p className="text-base mb-10 max-w-md mx-auto" style={{ color: "rgba(174,242,187,0.85)" }}>
            我们的爱尔兰专属顾问将根据你的兴趣，为你量身定制一份完整的旅行方案。
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/planner"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold transition-all hover:scale-[1.02]"
              style={{ background: "var(--color-gold, #B7862C)", color: "#fff" }}
            >
              免费定制行程
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
            <Link
              href="/inspiration"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all"
              style={{ border: "1.5px solid rgba(255,255,255,0.4)", color: "white" }}
            >
              浏览热门路线
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
