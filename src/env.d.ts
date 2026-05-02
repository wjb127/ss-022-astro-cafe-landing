/// <reference path="../.astro/types.d.ts" />

declare module "cloudflare:workers" {
  interface Env {
    DB: import("@cloudflare/workers-types").D1Database;
    BUCKET: import("@cloudflare/workers-types").R2Bucket;
  }
}
