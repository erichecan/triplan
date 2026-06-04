import Link from "next/link";

const footerLinks = {
  目的地: [
    { href: "/ireland", label: "爱尔兰介绍" },
    { href: "/inspiration", label: "旅行灵感" },
    { href: "/inspiration?cat=classic", label: "经典路线" },
    { href: "/inspiration?cat=nordic", label: "北欧冰岛" },
  ],
  特色产品: [
    { href: "/golf", label: "高尔夫之旅" },
    { href: "/inspiration?cat=honeymoon", label: "蜜月专线" },
    { href: "/inspiration?cat=culture", label: "文化美食" },
    { href: "/inspiration?cat=family", label: "亲子家庭" },
  ],
  关于我们: [
    { href: "/trust", label: "服务背书" },
    { href: "/trust#cases", label: "成功案例" },
    { href: "/trust#fleet", label: "车队介绍" },
    { href: "/planner", label: "联系我们" },
  ],
};

export default function Footer() {
  return (
    <footer
      className="border-t mt-24"
      style={{
        background: "var(--color-inverse-surface)",
        color: "var(--color-inverse-on-surface)",
        borderColor: "rgba(192,201,190,0.15)",
      }}
    >
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span
                className="material-symbols-outlined text-2xl"
                style={{
                  color: "var(--color-inverse-primary)",
                  fontVariationSettings: "'FILL' 1, 'wght' 600",
                }}
              >
                local_activity
              </span>
              <span
                className="text-xl font-bold"
                style={{
                  fontFamily: "var(--font-serif)",
                  color: "var(--color-inverse-primary)",
                }}
              >
                Eire Elite
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-5 opacity-75">
              都柏林本地高端车队，政府及大使馆接待经验。
              专为中国旅客提供爱尔兰深度定制旅行服务。
            </p>
            <div className="flex items-center gap-2 text-sm opacity-60">
              <span className="material-symbols-outlined text-base">location_on</span>
              <span>Dublin, Ireland</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4
                className="text-xs font-bold uppercase tracking-widest mb-4"
                style={{ color: "var(--color-inverse-primary)", letterSpacing: "0.1em" }}
              >
                {title}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm opacity-65 hover:opacity-100 transition-opacity"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div
          className="mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs opacity-40 border-t"
          style={{ borderColor: "rgba(192,201,190,0.15)" }}
        >
          <p>© 2024 Eire Elite. All rights reserved.</p>
          <p>都柏林本地团队 · 顾问在线 · 全程中文服务</p>
        </div>
      </div>
    </footer>
  );
}
