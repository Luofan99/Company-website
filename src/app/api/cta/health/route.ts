import { NextResponse } from "next/server";
import mysql from "mysql2/promise";

export const runtime = "nodejs";

const requiredEnv = ["ALIYUN_DB_HOST", "ALIYUN_DB_USER", "ALIYUN_DB_PASSWORD", "ALIYUN_DB_NAME"];

export async function GET() {
  if (!process.env.ALIYUN_DB_URL) {
    for (const key of requiredEnv) {
      if (!process.env[key]) {
        return NextResponse.json({ ok: false, message: "服务未配置数据库连接" }, { status: 500 });
      }
    }
  }

  try {
    const dbUrl = process.env.ALIYUN_DB_URL?.trim();
    const pool = dbUrl
      ? mysql.createPool(dbUrl)
      : mysql.createPool({
          host: process.env.ALIYUN_DB_HOST,
          port: Number(process.env.ALIYUN_DB_PORT ?? 3306),
          user: process.env.ALIYUN_DB_USER,
          password: process.env.ALIYUN_DB_PASSWORD,
          database: process.env.ALIYUN_DB_NAME,
          connectionLimit: 1,
          ssl: process.env.ALIYUN_DB_SSL === "true" ? { rejectUnauthorized: true } : undefined,
        });
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    await pool.end();
  } catch (error) {
    console.error("CTA health failed:", error);
    return NextResponse.json({ ok: false, message: "数据库连接失败" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
