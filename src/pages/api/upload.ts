import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

export const POST: APIRoute = async ({ request }) => {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return new Response(
        JSON.stringify({ error: "파일이 없습니다." }),
        { status: 400, headers: { "Content-Type": "application/json" } },
      );
    }

    const key = `uploads/${Date.now()}-${file.name}`;
    await env.BUCKET.put(key, file.stream(), {
      httpMetadata: { contentType: file.type },
    });

    return new Response(
      JSON.stringify({ success: true, key }),
      { status: 200, headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Upload API error:", error);
    return new Response(
      JSON.stringify({ error: "업로드 실패", detail: String(error) }),
      { status: 500, headers: { "Content-Type": "application/json" } },
    );
  }
};
