import { listDemoEvents } from "@/modules/events/repository";
import { findDemoGuestToken } from "@/modules/guests/repository";

export const dynamic = "force-dynamic";

/**
 * Short shareable demo links: /demo/boda and /demo/xv open the demo invitation with its sample
 * family pass, so people see the personalized version. Anything else goes to the home page.
 */
export async function GET(_req: Request, { params }: { params: { kind: string } }) {
  const demos = await listDemoEvents();
  const event = demos.find((e) => e.type === params.kind);
  if (!event) return goTo("/#demos");
  const token = await findDemoGuestToken(event.id);
  const target = `/e/${event.slug}${token ? `?g=${encodeURIComponent(token)}` : ""}`;
  return goTo(target);
}

// Relative Location: works the same on prod, stage and local without knowing the public host.
function goTo(path: string) {
  return new Response(null, { status: 307, headers: { Location: path, "Cache-Control": "no-store" } });
}
