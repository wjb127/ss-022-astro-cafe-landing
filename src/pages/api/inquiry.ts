import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

export const POST: APIRoute = async ({ request }) => {
  try {
    const { name, phone, message } = await request.json();

    if (!name || !phone) {
      return new Response(
        JSON.stringify({ error: "이름과 연락처는 필수입니다." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const db = env.DB;
    if (db) {
      await db
        .prepare(
          "INSERT INTO inquiries (name, phone, message) VALUES (?, ?, ?)",
        )
        .bind(name, phone, message || "")
        .run();
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Inquiry API error:", error);
    return new Response(
      JSON.stringify({
        error: "서버 오류가 발생했습니다.",
        detail: String(error),
      }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
};
