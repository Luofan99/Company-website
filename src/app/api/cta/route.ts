import { NextResponse } from "next/server";
import mysql, { type Pool } from "mysql2/promise";

export const runtime = "nodejs";

let pool: Pool | undefined;

const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
const phoneRegex = /^(\+?\d{1,4}[\s-]?)?(\d[\s-]?){7,14}\d$/;

const requiredEnv = ["ALIYUN_DB_HOST", "ALIYUN_DB_USER", "ALIYUN_DB_PASSWORD", "ALIYUN_DB_NAME"];

const getPool = () => {
  if (!pool) {
    const dbUrl = process.env.ALIYUN_DB_URL?.trim();
    pool = dbUrl
      ? mysql.createPool(dbUrl)
      : mysql.createPool({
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

const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const RATE_LIMIT_MAX = 6;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

const checkRateLimit = (key: string | null) => {
  if (!key) {
    return true;
  }
  const now = Date.now();
  const entry = rateLimitStore.get(key);
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
};

export async function POST(request: Request) {
  if (!process.env.ALIYUN_DB_URL) {
    for (const key of requiredEnv) {
      if (!process.env[key]) {
        return NextResponse.json({ message: "服务未配置数据库连接" }, { status: 500 });
      }
    }
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body.contact !== "string") {
    return NextResponse.json({ message: "参数错误" }, { status: 400 });
  }

  const userAgent = request.headers.get("user-agent");
  const ipHeader = request.headers.get("x-forwarded-for");
  const ip = ipHeader ? ipHeader.split(",")[0]?.trim() : null;
  const source = typeof body.source === "string" ? body.source.trim() : "landing-cta";

  if (!checkRateLimit(ip ?? "unknown")) {
    return NextResponse.json({ message: "提交过于频繁，请稍后再试" }, { status: 429 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const contact = body.contact.trim();

  if (!contact) {
    return NextResponse.json({ message: "请输入邮箱或手机号" }, { status: 400 });
  }
  if (!emailRegex.test(contact) && !phoneRegex.test(contact)) {
    return NextResponse.json({ message: "邮箱或手机号格式不正确" }, { status: 400 });
  }
  if (name.length > 64 || contact.length > 128) {
    return NextResponse.json({ message: "内容过长" }, { status: 400 });
  }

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
    console.error("CTA insert failed:", error);
    return NextResponse.json({ message: "写入失败" }, { status: 500 });
  }

  return NextResponse.json({ message: "ok" });
}
