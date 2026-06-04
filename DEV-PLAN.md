# DEV-PLAN.md — Eire Elite Ireland Travel Platform

## 读取的产品文档
- `refer/_1.md` — 产品需求（4大页面、核心产品线、转化漏斗）
- `refer/DESIGN.md` — Emerald Sovereign 设计系统（颜色、字体、间距、组件规则）
- `CLAUDE.md` — 架构设计、路由映射、设计 token 完整配置
- HTML 原型参考：`_2_desktop.html` / `_3_code.html` / `_4_code.html` / `_5_code.html` / `ireland_intro.html` / `route_detail.html` / `inspiration.html`

---

## 功能模块拆解（按开发顺序）

### Phase 1 — 基础框架搭建
1. 初始化 Next.js App Router 项目（TypeScript + Tailwind + ESLint）
2. 配置 Emerald Sovereign 设计 token 到 `tailwind.config.ts`（颜色/字体/间距/圆角）
3. 引入 Google Fonts（Noto Serif + Plus Jakarta Sans + Material Symbols）
4. 创建共享布局组件：`Navbar`（glassmorphism）、`Footer`

### Phase 2 — 核心页面（7 个路由）

| 路由 | 页面 | 原型参考 | 优先级 |
|------|------|----------|--------|
| `/` | 首页 Landing | `_2_desktop.html` | P0 |
| `/planner` | AI 行程定制器 | `_5_code.html` | P0（最高转化价值） |
| `/golf` | 高尔夫专题 | `_3_code.html` | P1 |
| `/trust` | 信任背书 | `_4_code.html` | P1 |
| `/ireland` | 爱尔兰目的地介绍 | `ireland_intro.html` | P1 |
| `/inspiration` | 旅行灵感发现 | `inspiration.html` | P1 |
| `/routes/[slug]` | 行程详情页（动态路由） | `route_detail.html` | P1 |

### Phase 3 — 表单提交 & 线索收集
- `/planner` 表单多步骤（预算/人数/天数/兴趣）
- 提交后写入数据库（PostgreSQL via Prisma）
- 同步发送邮件通知给运营（Nodemailer / Resend）
- 提交成功跳转感谢页 `/planner/thanks`

### Phase 4 — 路线数据层
- Prisma schema：`Route`（行程）、`Lead`（潜在客户表单提交）
- 内置种子数据：10 条示例路线（对应 inspiration 页的路线卡片）
- 路线详情页通过 `slug` 动态渲染

---

## 数据库 Schema 设计（精简 MVP）

```prisma
model Lead {
  id          String   @id @default(cuid())
  createdAt   DateTime @default(now())
  budget      String
  groupSize   Int
  duration    Int
  interests   String[]
  travelDate  String?
  name        String?
  wechat      String?
  phone       String?
  note        String?
}

model Route {
  id          String   @id @default(cuid())
  slug        String   @unique
  title       String
  subtitle    String?
  duration    Int      // 天数
  category    String   // classic / golf / honeymoon / culture / nordic
  region      String   // ireland / scotland / iceland / europe
  price       Int      // 起价（人民币）
  highlights  String[]
  days        Json     // 每日行程数组
  isHot       Boolean  @default(false)
  isNew       Boolean  @default(false)
  createdAt   DateTime @default(now())
}
```

---

## 页面/API 路由清单

```
app/
├── layout.tsx              # 根布局（字体、全局样式）
├── page.tsx                # 首页
├── planner/
│   ├── page.tsx            # 多步骤定制表单
│   └── thanks/page.tsx     # 提交成功感谢页
├── golf/page.tsx
├── trust/page.tsx
├── ireland/page.tsx
├── inspiration/page.tsx
├── routes/[slug]/page.tsx
└── api/
    └── leads/route.ts      # POST /api/leads — 保存表单线索
```

---

## 预计风险点

1. **Google Fonts 加载**：生产环境使用 `next/font/google`，开发期间网络可能较慢
2. **Tailwind 自定义 token**：颜色名称含连字符（如 `surface-container-high`），需用 CSS 变量或 `extend` 正确配置
3. **多步骤表单状态**：planner 多步骤用 `useState` + `useReducer` 管理，不依赖后端
4. **图片占位**：MVP 阶段继续使用 `picsum.photos`；上线前替换为真实图片
5. **邮件通知**：需要配置 SMTP 或 Resend API Key（`.env.local`），MVP 可先跳过邮件，仅写 DB

---

## ⚠️ 请确认以下信息后我再开始开发
