"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const DURATION_OPTIONS = ["3–5天", "6–8天", "9–12天", "13天以上"];
const INTEREST_OPTIONS = ["经典景点", "高尔夫", "蜜月浪漫", "亲子家庭", "美食文化", "北欧极光"];

export default function PlannerWidget() {
  const router = useRouter();
  const [duration, setDuration] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [contact, setContact] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const toggleInterest = (i: string) => {
    setInterests((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!duration || interests.length === 0) return;

    setSubmitting(true);
    try {
      await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          budget: "待确认",
          groupSize: 2,
          duration: parseInt(duration.split("–")[0] ?? "5"),
          interests,
          wechat: contact,
        }),
      });
    } catch {
      // Best-effort; proceed to planner
    }
    router.push("/planner");
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5">
      {/* Duration */}
      <div>
        <label className="block text-sm font-semibold mb-2.5" style={{ color: "var(--color-on-surface)" }}>
          旅行天数
        </label>
        <div className="grid grid-cols-2 gap-2">
          {DURATION_OPTIONS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDuration(d)}
              className="py-2.5 rounded-xl text-sm font-medium transition-all"
              style={{
                background: duration === d ? "var(--color-primary)" : "var(--color-surface-container)",
                color: duration === d ? "var(--color-on-primary)" : "var(--color-on-surface-variant)",
                border: duration === d ? "none" : "1px solid var(--color-outline-variant)",
              }}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Interests */}
      <div>
        <label className="block text-sm font-semibold mb-2.5" style={{ color: "var(--color-on-surface)" }}>
          旅行兴趣（可多选）
        </label>
        <div className="flex flex-wrap gap-2">
          {INTEREST_OPTIONS.map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => toggleInterest(i)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
              style={{
                background: interests.includes(i) ? "var(--color-secondary-container)" : "var(--color-surface-container)",
                color: interests.includes(i) ? "var(--color-on-secondary-container)" : "var(--color-on-surface-variant)",
                border: interests.includes(i) ? "1px solid var(--color-secondary)" : "1px solid var(--color-outline-variant)",
              }}
            >
              {i}
            </button>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div>
        <label className="block text-sm font-semibold mb-2.5" style={{ color: "var(--color-on-surface)" }}>
          微信号或手机号
        </label>
        <input
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="方便顾问联系您"
          className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
          style={{
            background: "var(--color-surface-container-low)",
            border: "1px solid var(--color-outline-variant)",
            color: "var(--color-on-surface)",
          }}
        />
      </div>

      <button
        type="submit"
        disabled={submitting || !duration || interests.length === 0}
        className="w-full py-3.5 rounded-full text-sm font-semibold transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
        style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
      >
        {submitting ? "提交中..." : "获取免费行程方案"}
      </button>
      <p className="text-center text-xs" style={{ color: "var(--color-on-surface-variant)" }}>
        免费咨询，顾问 24 小时内回复
      </p>
    </form>
  );
}
