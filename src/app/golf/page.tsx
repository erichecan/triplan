import Link from "next/link";

export const metadata = { title: "爱尔兰高尔夫专线 | Eire Elite" };

const COURSES = [
  {
    name: "Adare Manor",
    location: "Co. Limerick",
    badge: "锦标赛球场",
    desc: "2027年莱德杯举办地，18洞设计融合历史庄园与现代精髓，享有全球顶级球场殊荣。",
    img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=800&q=80",
    tags: ["锦标赛级", "城堡酒店"],
  },
  {
    name: "Royal County Down",
    location: "Newcastle",
    badge: "精英难度",
    desc: "世界排名前五，莫恩山脉为背景，沿海球道穿越壮丽沙丘，挑战与风景并存。",
    img: "https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&q=80",
    tags: ["海滨球道", "壮观景观"],
  },
  {
    name: "Ballybunion Golf Club",
    location: "Co. Kerry",
    badge: "传奇球场",
    desc: "超过125年历史，汤姆·沃森称其为世界最佳高尔夫球场之一，大西洋海风磨砺每一球。",
    img: "https://images.unsplash.com/photo-1505816014357-96b5ff457e9a?w=800&q=80",
    tags: ["百年历史", "大西洋景观"],
  },
  {
    name: "Portmarnock Golf Club",
    location: "都柏林",
    badge: "殿堂级",
    desc: "近百年英国公开赛预选赛场地，距都柏林仅20分钟，是球迷朝圣之地。",
    img: "https://images.unsplash.com/photo-1562159856-39a2bad9c23e?w=800&q=80",
    tags: ["近市中心", "公开赛场地"],
  },
];

const SERVICES = [
  { icon: "sports_golf", title: "杆袋专属运输", desc: "从机场到每一个球场，白手套式装卸，全程保险，绝不损伤您的爱杆。" },
  { icon: "airport_shuttle", title: "豪华礼宾车队", desc: "梅赛德斯·奔驰车队专为球队巡回设计，超大行李空间轻松容纳多套装备。" },
  { icon: "schedule", title: "一站式开球时间", desc: "直接与各球场管理层合作，确保旺季黄金时间段，无需苦等。" },
  { icon: "hotel", title: "城堡酒店搭配", desc: "每晚入住与球场相配的顶级庄园或城堡酒店，让旅途本身成为享受。" },
];

export default function GolfPage() {
  return (
    <main className="min-h-screen" style={{ background: "var(--color-surface)" }}>
      {/* Hero */}
      <section
        className="relative flex items-end pt-24 pb-16 overflow-hidden min-h-[560px]"
        style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, #004b23 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)", backgroundSize: "32px 32px" }}
        />
        <div className="container-site relative z-10">
          <span
            className="inline-block px-3 py-1.5 rounded-full text-xs font-bold tracking-[0.15em] uppercase mb-5"
            style={{ background: "var(--color-secondary-container)", color: "var(--color-on-secondary-container)" }}
          >
            高尔夫专线 · 全球排名前20球场
          </span>
          <h1
            className="text-4xl lg:text-6xl font-bold text-white mb-5 max-w-2xl"
            style={{ fontFamily: "var(--font-serif)", lineHeight: 1.2 }}
          >
            踏上爱尔兰<br />传奇球道
          </h1>
          <p className="text-lg mb-8 max-w-xl" style={{ color: "rgba(174,242,187,0.85)" }}>
            300余座世界级球场，Adare Manor、Royal County Down……每一球道都有一个故事。
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/planner"
              className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:scale-[1.02]"
              style={{ background: "var(--color-gold, #B7862C)", color: "#fff" }}
            >
              定制高尔夫行程
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
            <a
              href="#courses"
              className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all"
              style={{ border: "1.5px solid rgba(255,255,255,0.4)", color: "white" }}
            >
              查看球场
            </a>
          </div>
        </div>
        {/* Decorative golf ball */}
        <div
          className="absolute right-12 bottom-16 w-32 h-32 rounded-full opacity-10 hidden lg:block"
          style={{ background: "white", boxShadow: "inset -8px -8px 24px rgba(0,0,0,0.3)" }}
        />
      </section>

      {/* Stats bar */}
      <section style={{ background: "var(--color-primary-container)" }}>
        <div className="container-site py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "300+", label: "合作球场" },
              { num: "8", label: "全球Top20球场" },
              { num: "15年", label: "专业运营经验" },
              { num: "24h", label: "专属管家服务" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold mb-1" style={{ color: "var(--color-inverse-primary)", fontFamily: "var(--font-serif)" }}>{s.num}</div>
                <div className="text-sm" style={{ color: "var(--color-on-primary-container)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Showcase */}
      <section id="courses" className="py-20">
        <div className="container-site">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-secondary)" }}>LEGENDARY COURSES</p>
              <h2 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}>
                殿堂级球场
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {COURSES.map((course) => (
              <div
                key={course.name}
                className="group relative rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl"
                style={{ background: "var(--color-surface-container-low)" }}
              >
                <div className="relative overflow-hidden" style={{ paddingBottom: "56%" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={course.img}
                    alt={course.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    style={{ filter: "grayscale(15%)" }}
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 40%, rgba(0,50,21,0.85))" }} />
                  <div className="absolute bottom-4 left-4 text-white">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: "var(--color-secondary-container)", color: "var(--color-on-secondary-container)" }}>
                        {course.badge}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold" style={{ fontFamily: "var(--font-serif)" }}>{course.name}</h3>
                    <p className="flex items-center gap-1 text-sm mt-1 opacity-80">
                      <span className="material-symbols-outlined text-base">location_on</span>
                      {course.location}
                    </p>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-sm mb-3" style={{ color: "var(--color-on-surface-variant)" }}>{course.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {course.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{ background: "var(--color-surface-container)", color: "var(--color-on-surface-variant)", border: "1px solid var(--color-outline-variant)" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: "var(--color-primary-container)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)", backgroundSize: "32px 32px" }}
        />
        <div className="container-site relative z-10">
          <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-on-primary-container)" }}>OUR EXPERTISE</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-12" style={{ fontFamily: "var(--font-serif)" }}>
            专业级<br className="sm:hidden" />后勤保障
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SERVICES.map((s) => (
              <div
                key={s.title}
                className="p-6 rounded-2xl"
                style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "var(--color-secondary-container)" }}
                >
                  <span className="material-symbols-outlined" style={{ color: "var(--color-on-secondary-container)" }}>{s.icon}</span>
                </div>
                <h4 className="text-base font-bold text-white mb-2">{s.title}</h4>
                <p className="text-sm" style={{ color: "var(--color-on-primary-container)" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Itinerary */}
      <section className="py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-secondary)" }}>SAMPLE ITINERARY</p>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}>
              爱尔兰高尔夫7日精华行程
            </h2>
            <p className="text-base" style={{ color: "var(--color-on-surface-variant)" }}>每段行程均由高尔夫专业顾问亲自设计，融合球场、美食与住宿体验</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-7 gap-4 max-w-4xl mx-auto">
            {[
              { day: "Day 1", city: "都柏林", course: "Portmarnock" },
              { day: "Day 2", city: "基尔代尔", course: "The K Club" },
              { day: "Day 3", city: "利默里克", course: "Adare Manor" },
              { day: "Day 4", city: "凯里", course: "Ballybunion" },
              { day: "Day 5", city: "戈尔韦", course: "Galway Bay" },
              { day: "Day 6", city: "纽卡斯尔", course: "Royal County Down" },
              { day: "Day 7", city: "都柏林", course: "归程" },
            ].map((d, i) => (
              <div
                key={d.day}
                className="p-4 rounded-xl text-center"
                style={{
                  background: i === 2 || i === 5 ? "var(--color-primary)" : "var(--color-surface-container)",
                  color: i === 2 || i === 5 ? "white" : "var(--color-on-surface)",
                }}
              >
                <div className="text-xs font-bold tracking-widest mb-1 opacity-70">{d.day}</div>
                <div className="text-sm font-semibold mb-1">{d.city}</div>
                <div className="text-xs opacity-70">{d.course}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "var(--color-surface-container-low)" }}>
        <div className="container-site text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}>
            准备好出发了吗？
          </h2>
          <p className="text-base mb-10 max-w-md mx-auto" style={{ color: "var(--color-on-surface-variant)" }}>
            高尔夫专属顾问将根据您的球技、时间和预算，为您量身定制最完美的爱尔兰球道之旅。
          </p>
          <Link
            href="/planner"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold transition-all hover:scale-[1.02]"
            style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
          >
            免费咨询高尔夫行程
            <span className="material-symbols-outlined text-base">golf_course</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
