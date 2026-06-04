import Link from "next/link";

export const metadata = { title: "外交资历 | Eire Elite" };

const MISSIONS = [
  {
    title: "欧盟峰会国家代表团",
    subtitle: "STATE DELEGATION TRANSPORT",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    large: true,
  },
];

const FLEET = [
  {
    name: "行政座驾",
    model: "梅赛德斯·奔驰 S-Class 长轴版",
    desc: "专为外交礼宾接待配置，应要求可提供装甲选项，满足国家级安保需求。",
    img: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80",
    tags: ["私密隔断", "卫星加密通讯"],
  },
  {
    name: "外交团组专车",
    model: "梅赛德斯·奔驰 V-Class 会议配置",
    desc: "可移动会议室配置，集成气候控制与高级隔音，专为团组出行设计。",
    img: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
    tags: ["7座舒适布局", "车载会议桌"],
  },
  {
    name: "高尔夫球队专车",
    model: "梅赛德斯·奔驰 V-Class 高尔夫版",
    desc: "超大行李空间专为高尔夫装备设计，配备温控杆袋存储舱。",
    img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80",
    tags: ["装备专舱", "球场直达"],
  },
];

const STANDARDS = [
  {
    icon: "person",
    title: "制服礼宾司机",
    desc: "通过高级防御驾驶与外交礼仪培训，着量身定制深灰色西服，时刻保持专业形象。",
  },
  {
    icon: "translate",
    title: "多语种文化向导",
    desc: "精通中英双语及8种以上语言的文化陪同，提供历史背景讲解与无缝翻译服务。",
  },
  {
    icon: "concierge",
    title: "礼宾级全程保障",
    desc: "24小时作战室实时监控所有车辆动向，提供动态路线优化与安保信息更新。",
  },
  {
    icon: "verified",
    title: "零安全事故记录",
    desc: "自成立以来保持100%安全记录，已服务逾45个驻爱尔兰大使馆及外交机构。",
  },
];

const TESTIMONIALS = [
  {
    quote: "此次部长级访问的礼宾接待超越了我们的一切预期。Eire Elite是爱尔兰外交出行的唯一选择。",
    name: "礼宾官员",
    org: "外交代表团",
  },
  {
    quote: "从抵达到离境，体验无可挑剔。车队维护完善，司机出类拔萃，细节令人印象深刻。",
    name: "董事总经理",
    org: "国际投资机构",
  },
  {
    quote: "公司高管访问爱尔兰期间，Eire Elite提供了我们在全球任何地方都未曾体验过的服务水准。",
    name: "首席运营官",
    org: "世界500强企业",
  },
];

export default function TrustPage() {
  return (
    <main className="min-h-screen" style={{ background: "var(--color-surface)" }}>
      {/* Hero */}
      <section
        className="relative flex items-end pt-24 pb-16 overflow-hidden min-h-[480px]"
        style={{ background: "linear-gradient(135deg, var(--color-primary) 0%, #001a0d 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)", backgroundSize: "40px 40px" }}
        />
        <div className="container-site relative z-10">
          <span
            className="inline-block px-3 py-1.5 rounded-full text-xs font-bold tracking-[0.15em] uppercase mb-5"
            style={{ background: "var(--color-secondary-container)", color: "var(--color-on-secondary-container)" }}
          >
            SUCCESS STORIES · 外交资历认证
          </span>
          <h1
            className="text-4xl lg:text-6xl font-bold text-white mb-5 max-w-2xl"
            style={{ fontFamily: "var(--font-serif)", lineHeight: 1.2 }}
          >
            卓越服务的<br />传承
          </h1>
          <p className="text-lg mb-8 max-w-xl" style={{ color: "rgba(174,242,187,0.85)" }}>
            为全球最顶尖的外交代表团提供无与伦比的安保、谨慎与奢华出行体验，已服务45+驻爱大使馆。
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/planner"
              className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all hover:scale-[1.02]"
              style={{ background: "var(--color-gold, #B7862C)", color: "#fff" }}
            >
              预约礼宾服务
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
            <a
              href="#fleet"
              className="flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all"
              style={{ border: "1.5px solid rgba(255,255,255,0.4)", color: "white" }}
            >
              查看车队
            </a>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: "var(--color-primary-container)" }}>
        <div className="container-site py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { num: "45+", label: "合作大使馆" },
              { num: "0", label: "安全事故记录" },
              { num: "18年", label: "外交礼宾经验" },
              { num: "8+", label: "通晓语言" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold mb-1" style={{ color: "var(--color-inverse-primary)", fontFamily: "var(--font-serif)" }}>{s.num}</div>
                <div className="text-sm" style={{ color: "var(--color-on-primary-container)" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Diplomatic Missions */}
      <section className="py-20">
        <div className="container-site">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-secondary)" }}>DIPLOMATIC MISSIONS</p>
              <h2 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}>
                外交使命
              </h2>
            </div>
            <span className="material-symbols-outlined text-2xl" style={{ color: "var(--color-surface-tint, #2a6a3f)" }}>verified</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Feature image card */}
            <div className="relative overflow-hidden rounded-2xl shadow-xl" style={{ minHeight: "400px" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1000&q=80"
                alt="欧盟峰会国家代表团接待"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,50,21,0.92) 0%, transparent 50%)" }} />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <p className="text-xs font-bold tracking-[0.15em] uppercase mb-2 opacity-70">EUROPEAN UNION SUMMIT</p>
                <h3 className="text-2xl font-bold" style={{ fontFamily: "var(--font-serif)" }}>欧盟峰会国家代表团接送</h3>
              </div>
            </div>

            {/* Stats cards */}
            <div className="grid grid-cols-2 gap-6">
              <div
                className="p-8 rounded-2xl flex flex-col justify-between"
                style={{ background: "var(--color-tertiary-container)" }}
              >
                <span className="material-symbols-outlined text-4xl" style={{ color: "var(--color-on-tertiary-container)" }}>policy</span>
                <div className="mt-6">
                  <p className="text-3xl font-bold text-white mb-1" style={{ fontFamily: "var(--font-serif)" }}>45+</p>
                  <p className="text-xs uppercase tracking-wider text-white/60">Embassy Partners</p>
                </div>
              </div>
              <div
                className="p-8 rounded-2xl flex flex-col justify-between"
                style={{ background: "var(--color-surface-container-high)", border: "1px solid var(--color-outline-variant)" }}
              >
                <span className="material-symbols-outlined text-4xl" style={{ color: "var(--color-primary)" }}>military_tech</span>
                <div className="mt-6">
                  <p className="text-3xl font-bold mb-1" style={{ color: "var(--color-primary)", fontFamily: "var(--font-serif)" }}>Zero</p>
                  <p className="text-xs uppercase tracking-wider" style={{ color: "var(--color-on-surface-variant)" }}>Security Breaches</p>
                </div>
              </div>
              <div
                className="col-span-2 p-8 rounded-2xl"
                style={{ background: "var(--color-surface-container-low)", border: "1px solid var(--color-outline-variant)" }}
              >
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-3xl mt-0.5" style={{ color: "var(--color-primary)" }}>shield_with_heart</span>
                  <div>
                    <h4 className="font-bold mb-2" style={{ color: "var(--color-on-surface)" }}>全球认可的服务标准</h4>
                    <p className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>
                      已通过爱尔兰国家礼宾服务认证，持有驻爱多国大使馆长期合作协议，是爱尔兰唯一服务超过40个外交机构的私人出行公司。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fleet Gallery */}
      <section
        id="fleet"
        className="py-20 overflow-hidden"
        style={{ background: "var(--color-primary)" }}
      >
        <div className="container-site mb-10">
          <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-on-primary-container)" }}>EXECUTIVE FLEET</p>
          <h2 className="text-3xl lg:text-4xl font-bold text-white" style={{ fontFamily: "var(--font-serif)" }}>
            外交礼宾车队
          </h2>
          <p className="mt-2 text-base" style={{ color: "var(--color-on-primary-container)" }}>
            为国事访问与贵宾出行提供精准后勤保障
          </p>
        </div>

        <div className="flex gap-6 overflow-x-auto pb-6 px-4 md:px-8 snap-x snap-mandatory" style={{ scrollbarWidth: "none" }}>
          {FLEET.map((vehicle) => (
            <div
              key={vehicle.name}
              className="min-w-[85vw] md:min-w-[400px] snap-center rounded-2xl p-6 flex-shrink-0"
              style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,255,255,0.2)" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={vehicle.img}
                alt={vehicle.name}
                className="w-full h-48 object-cover rounded-xl mb-6"
              />
              <h4 className="text-lg font-bold text-white mb-1" style={{ fontFamily: "var(--font-serif)" }}>{vehicle.name}</h4>
              <p className="text-xs mb-3" style={{ color: "var(--color-on-primary-container)" }}>{vehicle.model}</p>
              <p className="text-sm mb-5" style={{ color: "rgba(174,242,187,0.75)" }}>{vehicle.desc}</p>
              <div className="flex gap-4 flex-wrap">
                {vehicle.tags.map((tag) => (
                  <div key={tag} className="flex items-center gap-1 text-xs font-bold uppercase" style={{ color: "var(--color-inverse-primary)" }}>
                    <span className="material-symbols-outlined text-sm">check_circle</span>
                    {tag}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Protocol & Standards */}
      <section className="py-20">
        <div className="container-site">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-secondary)" }}>OUR STANDARDS</p>
              <h2 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}>
                礼宾规范与标准
              </h2>
            </div>

            <div
              className="rounded-2xl p-8 md:p-12 space-y-10"
              style={{ background: "var(--color-surface-container-low)", border: "1px solid var(--color-outline-variant)" }}
            >
              {STANDARDS.map((s) => (
                <div key={s.title} className="flex gap-6">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: "var(--color-primary)" }}
                  >
                    <span className="material-symbols-outlined text-xl" style={{ color: "white" }}>{s.icon}</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2" style={{ color: "var(--color-primary)", fontFamily: "var(--font-serif)" }}>{s.title}</h4>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--color-on-surface-variant)" }}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20" style={{ background: "var(--color-surface-container-low)" }}>
        <div className="container-site">
          <div className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.15em] uppercase mb-3" style={{ color: "var(--color-secondary)" }}>TESTIMONIALS</p>
            <h2 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}>
              客户评价
            </h2>
            <div className="w-12 h-1 mx-auto mt-4 rounded-full" style={{ background: "var(--color-gold, #B7862C)" }} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="p-8 rounded-2xl"
                style={{ background: "white", borderLeft: "4px solid var(--color-primary)" }}
              >
                <p className="text-base italic mb-6 leading-relaxed" style={{ color: "var(--color-on-surface)", fontFamily: "var(--font-serif)" }}>
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="text-sm font-bold" style={{ color: "var(--color-primary)" }}>{t.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--color-on-surface-variant)" }}>{t.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "var(--color-primary)" }}>
        <div className="container-site text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-serif)" }}>
            为您的贵宾之旅护航
          </h2>
          <p className="text-base mb-10 max-w-md mx-auto" style={{ color: "var(--color-on-primary-container)" }}>
            无论是国家访问、企业差旅还是高端私人出行，Eire Elite为您提供爱尔兰最高礼宾标准。
          </p>
          <Link
            href="/planner"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full font-semibold transition-all hover:scale-[1.02]"
            style={{ background: "var(--color-gold, #B7862C)", color: "white" }}
          >
            联系礼宾团队
            <span className="material-symbols-outlined text-base">arrow_forward</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
