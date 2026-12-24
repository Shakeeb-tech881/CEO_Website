import { biography, site } from "@/content/site";

export function GET() {
  return new Response(`${site.name}\n${site.role}, ${site.company}\n\n${biography.join("\n\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
