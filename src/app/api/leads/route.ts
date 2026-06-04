export const dynamic = "force-dynamic";

import { prisma } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { budget, groupSize, duration, interests, travelDate, name, wechat, phone, note } = body;

    if (!budget || !groupSize || !duration || !interests?.length) {
      return NextResponse.json({ error: "缺少必填字段" }, { status: 400 });
    }

    const lead = await prisma.lead.create({
      data: {
        budget: String(budget),
        groupSize: Number(groupSize),
        duration: Number(duration),
        interests: Array.isArray(interests) ? interests : [interests],
        travelDate: travelDate ?? null,
        name: name ?? null,
        wechat: wechat ?? null,
        phone: phone ?? null,
        note: note ?? null,
      },
    });

    return NextResponse.json({ id: lead.id }, { status: 201 });
  } catch (error) {
    console.error("[API /leads]", error);
    return NextResponse.json(
      {
        error: "服务器错误",
        ...(process.env.NODE_ENV === "development" && { detail: String(error) }),
      },
      { status: 500 }
    );
  }
}
