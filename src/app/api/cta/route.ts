import { NextResponse } from "next/server";
import mysql, { type Pool } from "mysql2/promise";

export const runtime = "nodejs";

let pool: Pool | undefined;

const requiredEnv = ["ALIYUN_DB_HOST", "ALIYUN_DB_USER", "ALIYUN_DB_PASSWORD", "ALIYUN_DB_NAME"];

const getPool = () => {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.ALIYUN_DB_HOST,
      port: Number(process.env.ALIYUN_DB_PORT ?? 3306),
      user: process.env.ALIYUN_DB_USER,
      password: process.env.ALIYUN_DB_PASSWORD,
      database: process.env.ALIYUN_DB_NAME,
      connectionLimit: 6,
      ssl: process.env.ALIYUN_DB_SSL === "true" ? { rejectUnauthorized: true } : undefined,
    });
  }
  return pool;
};

export async function POST(request: Request) {
  for (const key of requiredEnv) {
    if (!process.env[key]) {
      return NextResponse.json({ message: "服务未配置数据库连接" }, { status: 500 });
    }
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body.contact !== "string") {
    return NextResponse.json({ message: "参数错误" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact = body.contact.trim();

  if (!contact) {
    return NextResponse.json({ message: "请输入邮箱或手机号" }, { status: 400 });
  }

  const userAgent = request.headers.get("user-agent");
  const ipHeader = request.headers.get("x-forwarded-for");
  const ip = ipHeader ? ipHeader.split(",")[0]?.trim() : null;
  const source = typeof body.source === "string" ? body.source.trim() : "landing-cta";

  try {
    const db = getPool();
    await db.execute("INSERT INTO cta_leads (name, contact, source, user_agent, ip) VALUES (?, ?, ?, ?, ?)", [
      name || null,
      contact,
      source,
      userAgent,
      ip,
    ]);
  } catch (error) {
    return NextResponse.json({ message: "写入失败" }, { status: 500 });
  }

  return NextResponse.json({ message: "ok" });
}
