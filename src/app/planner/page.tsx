import PlannerForm from "./PlannerForm";

export const metadata = { title: "定制我的行程 | Eire Elite" };

export default function PlannerPage() {
  return (
    <main className="min-h-screen pt-24 pb-20" style={{ background: "var(--color-surface)" }}>
      {/* Header */}
      <section className="py-12 text-center" style={{ background: "var(--color-primary)" }}>
        <div className="container-site">
          <p className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: "var(--color-inverse-primary)" }}>
            免费定制 · 24小时响应
          </p>
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4" style={{ fontFamily: "var(--font-serif)" }}>
            定制您的爱尔兰之旅
          </h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: "rgba(239,242,235,0.75)" }}>
            告诉我们您的旅行想法，专属顾问将在 24 小时内为您量身设计完整方案
          </p>
        </div>
      </section>

      {/* Form */}
      <section className="py-16">
        <div className="container-site max-w-2xl">
          <PlannerForm />
        </div>
      </section>
    </main>
  );
}
