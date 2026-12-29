# Eire Elite

![Ireland trip planning and destination routes](assets/readme/triplan-hero.svg)

> Plan a tailored Ireland journey around places, stays, and experiences.

Eire Elite is a travel planning platform focused on Ireland. The application includes a trip planner, destination information, golf travel, travel inspiration, route details, and a trust page.

## Run locally

Requires Node.js and a PostgreSQL database configured for Prisma.

```bash
npm install
npm run dev
```

Use `npm run build` for a production build. Database generation, migration, and seed commands are listed in `package.json`.

## Stack

Next.js, React, TypeScript, Prisma, and PostgreSQL.

## 工程方法

我做复杂系统坚持架构先行：先定边界与契约，再用类型检查、单元测试和 CI 持续验证规则；每一步都可检查，最后由人审阅实际结果。
