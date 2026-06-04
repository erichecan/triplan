"use client";

import { useState } from "react";

type FormData = {
  budget: string;
  groupSize: string;
  duration: string;
  travelDate: string;
  interests: string[];
  name: string;
  wechat: string;
  phone: string;
  note: string;
};

const STEPS = [
  { id: 1, label: "旅行基本信息" },
  { id: 2, label: "出行偏好" },
  { id: 3, label: "联系方式" },
];

const BUDGET_OPTIONS = ["¥5,000 以下", "¥5,000–10,000", "¥10,000–20,000", "¥20,000–40,000", "¥40,000 以上"];
const GROUP_OPTIONS = ["1人", "2人", "3–4人", "5–8人", "9人以上"];
const DURATION_OPTIONS = ["3–5天", "6–8天", "9–12天", "13天以上"];
const INTEREST_OPTIONS = [
  { value: "经典景点", icon: "landscape" },
  { value: "高尔夫", icon: "golf_course" },
  { value: "蜜月浪漫", icon: "favorite" },
  { value: "亲子家庭", icon: "child_care" },
  { value: "美食文化", icon: "restaurant" },
  { value: "北欧极光", icon: "nights_stay" },
  { value: "城堡古迹", icon: "castle" },
  { value: "户外徒步", icon: "hiking" },
];

const EMPTY: FormData = {
  budget: "", groupSize: "", duration: "", travelDate: "",
  interests: [], name: "", wechat: "", phone: "", note: "",
};

export default function PlannerForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const set = (key: keyof FormData, value: string) => setForm((f) => ({ ...f, [key]: value }));
  const toggleInterest = (v: string) =>
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(v) ? f.interests.filter((x) => x !== v) : [...f.interests, v],
    }));

  const canNext = () => {
    if (step === 1) return form.budget && form.groupSize && form.duration;
    if (step === 2) return form.interests.length > 0;
    return true;
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    try {
      const durationNum = parseInt(form.duration.split("–")[0] ?? "5");
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          budget: form.budget,
          groupSize: parseInt(form.groupSize.replace(/[^0-9]/g, "") || "2"),
          duration: durationNum,
          interests: form.interests,
          travelDate: form.travelDate || null,
          name: form.name || null,
          wechat: form.wechat || null,
          phone: form.phone || null,
          note: form.note || null,
        }),
      });
      if (!res.ok) throw new Error("提交失败，请重试");
      setSubmitted(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "提交失败，请重试");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div
          className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: "var(--color-primary)" }}
        >
          <span className="material-symbols-outlined text-4xl" style={{ color: "var(--color-on-primary)", fontVariationSettings: "'FILL' 1" }}>
            check_circle
          </span>
        </div>
        <h2 className="text-3xl font-bold mb-4" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
          方案申请成功！
        </h2>
        <p className="text-base mb-8" style={{ color: "var(--color-on-surface-variant)" }}>
          我们的顾问将在 <strong>24 小时内</strong>通过微信或电话与您联系，为您设计专属爱尔兰行程。
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="/"
            className="px-6 py-3 rounded-full text-sm font-semibold transition-all hover:scale-[1.02]"
            style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
          >
            返回首页
          </a>
          <a
            href="/inspiration"
            className="px-6 py-3 rounded-full text-sm font-semibold border transition-all hover:bg-surface-container"
            style={{ borderColor: "var(--color-outline-variant)", color: "var(--color-on-surface-variant)" }}
          >
            浏览更多路线
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Progress steps */}
      <div className="flex items-center mb-10">
        {STEPS.map((s, i) => (
          <div key={s.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                style={{
                  background: step >= s.id ? "var(--color-primary)" : "var(--color-surface-container)",
                  color: step >= s.id ? "var(--color-on-primary)" : "var(--color-on-surface-variant)",
                }}
              >
                {step > s.id ? (
                  <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
                ) : (
                  s.id
                )}
              </div>
              <span
                className="text-xs mt-1.5 text-center hidden sm:block"
                style={{ color: step >= s.id ? "var(--color-primary)" : "var(--color-on-surface-variant)" }}
              >
                {s.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className="flex-1 h-0.5 mx-3 mb-4 transition-all"
                style={{ background: step > s.id ? "var(--color-primary)" : "var(--color-outline-variant)" }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Card */}
      <div className="rounded-2xl p-8" style={{ background: "var(--color-surface-container-low)", border: "1px solid var(--color-outline-variant)" }}>
        {step === 1 && (
          <div className="space-y-7">
            <h2 className="text-2xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
              旅行基本信息
            </h2>

            <div>
              <label className="block text-sm font-semibold mb-3" style={{ color: "var(--color-on-surface)" }}>人均预算</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {BUDGET_OPTIONS.map((b) => (
                  <button
                    key={b} type="button" onClick={() => set("budget", b)}
                    className="py-3 px-4 rounded-xl text-sm font-medium text-left transition-all"
                    style={{
                      background: form.budget === b ? "var(--color-primary)" : "var(--color-surface-container)",
                      color: form.budget === b ? "var(--color-on-primary)" : "var(--color-on-surface-variant)",
                      border: form.budget === b ? "none" : "1px solid var(--color-outline-variant)",
                    }}
                  >{b}</button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3" style={{ color: "var(--color-on-surface)" }}>出行人数</label>
              <div className="flex flex-wrap gap-3">
                {GROUP_OPTIONS.map((g) => (
                  <button
                    key={g} type="button" onClick={() => set("groupSize", g)}
                    className="py-2.5 px-5 rounded-full text-sm font-medium transition-all"
                    style={{
                      background: form.groupSize === g ? "var(--color-primary)" : "var(--color-surface-container)",
                      color: form.groupSize === g ? "var(--color-on-primary)" : "var(--color-on-surface-variant)",
                      border: form.groupSize === g ? "none" : "1px solid var(--color-outline-variant)",
                    }}
                  >{g}</button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-3" style={{ color: "var(--color-on-surface)" }}>旅行天数</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {DURATION_OPTIONS.map((d) => (
                  <button
                    key={d} type="button" onClick={() => set("duration", d)}
                    className="py-3 rounded-xl text-sm font-medium transition-all"
                    style={{
                      background: form.duration === d ? "var(--color-primary)" : "var(--color-surface-container)",
                      color: form.duration === d ? "var(--color-on-primary)" : "var(--color-on-surface-variant)",
                      border: form.duration === d ? "none" : "1px solid var(--color-outline-variant)",
                    }}
                  >{d}</button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--color-on-surface)" }}>
                预计出发时间 <span className="font-normal" style={{ color: "var(--color-on-surface-variant)" }}>(选填)</span>
              </label>
              <input
                type="text"
                value={form.travelDate}
                onChange={(e) => set("travelDate", e.target.value)}
                placeholder="如：2025年5月、暑假、春节前后…"
                className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                style={{
                  background: "var(--color-surface-container-low)",
                  border: "1px solid var(--color-outline-variant)",
                  color: "var(--color-on-surface)",
                }}
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-7">
            <h2 className="text-2xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
              您对什么最感兴趣？
            </h2>
            <p className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>可多选，顾问将根据您的兴趣推荐最合适的路线</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {INTEREST_OPTIONS.map(({ value, icon }) => {
                const selected = form.interests.includes(value);
                return (
                  <button
                    key={value} type="button" onClick={() => toggleInterest(value)}
                    className="flex flex-col items-center gap-2 py-5 rounded-2xl transition-all"
                    style={{
                      background: selected ? "var(--color-primary-container)" : "var(--color-surface-container)",
                      border: selected ? "1.5px solid var(--color-primary)" : "1.5px solid transparent",
                      color: selected ? "var(--color-on-primary-container)" : "var(--color-on-surface-variant)",
                    }}
                  >
                    <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: selected ? "'FILL' 1" : "'FILL' 0", color: selected ? "var(--color-on-primary-container)" : "var(--color-on-surface-variant)" }}>{icon}</span>
                    <span className="text-xs font-semibold">{value}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
              方便顾问联系您
            </h2>
            <p className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>信息仅用于为您制定方案，绝不外泄</p>

            {[
              { key: "name" as const, label: "您的姓名", placeholder: "称呼即可，如：王先生", required: false },
              { key: "wechat" as const, label: "微信号", placeholder: "方便我们发送行程方案", required: false },
              { key: "phone" as const, label: "手机号码", placeholder: "中国大陆 / 香港 / 台湾均可", required: false },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="block text-sm font-semibold mb-2" style={{ color: "var(--color-on-surface)" }}>{label}</label>
                <input
                  type="text"
                  value={form[key]}
                  onChange={(e) => set(key, e.target.value)}
                  placeholder={placeholder}
                  className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all focus:ring-2"
                  style={{
                    background: "var(--color-surface-container-low)",
                    border: "1px solid var(--color-outline-variant)",
                    color: "var(--color-on-surface)",
                  }}
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--color-on-surface)" }}>
                补充说明 <span className="font-normal" style={{ color: "var(--color-on-surface-variant)" }}>(选填)</span>
              </label>
              <textarea
                value={form.note}
                onChange={(e) => set("note", e.target.value)}
                placeholder="如：庆祝结婚30周年、带家中老人、孩子9岁、希望住城堡酒店…"
                rows={3}
                className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
                style={{
                  background: "var(--color-surface-container-low)",
                  border: "1px solid var(--color-outline-variant)",
                  color: "var(--color-on-surface)",
                }}
              />
            </div>

            {error && (
              <p className="text-sm" style={{ color: "var(--color-error)" }}>{error}</p>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-10">
          {step > 1 ? (
            <button
              type="button" onClick={() => setStep((s) => s - 1)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
              style={{ color: "var(--color-on-surface-variant)", border: "1px solid var(--color-outline-variant)" }}
            >
              <span className="material-symbols-outlined text-base">arrow_back</span>
              上一步
            </button>
          ) : <div />}

          {step < STEPS.length ? (
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canNext()}
              className="flex items-center gap-2 px-7 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
            >
              下一步
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center gap-2 px-7 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-[1.02] disabled:opacity-50"
              style={{ background: "var(--color-gold)", color: "var(--color-on-gold)" }}
            >
              {loading ? "提交中..." : "提交申请"}
              <span className="material-symbols-outlined text-base">send</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
