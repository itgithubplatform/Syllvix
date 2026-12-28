import { NextResponse } from "next/server";
import { checkDatabaseHealth } from "@/lib/repository";
import { siteConfig } from "@/config/site";

export async function GET() {
  const database = await checkDatabaseHealth();
  return NextResponse.json({
    ok: true,
    name: siteConfig.name,
    authIntegrated: false,
    orm: "drizzle-orm",
    database,
    timestamp: new Date().toISOString(),
  });
}
