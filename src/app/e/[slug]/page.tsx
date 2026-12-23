import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEventBySlug } from "@/modules/events/repository";
import { findGuestByToken, listGuestbook, toPublicGuest } from "@/modules/guests/repository";
import InvitationView from "@/components/InvitationView";
import { DEFAULT_COVER_IMAGE } from "@/lib/eventTemplate";
import type { EventInvitation } from "@/lib/types";
import { SITE_NAME, longDate, pageOpenGraph, previewImage, robotsFor } from "@/lib/site";

export const dynamic = "force-dynamic";

type Props = {
  params: { slug: string };
  searchParams: { g?: string; preview?: string };
};

// Metadata and the page share one lookup per request.
const loadEvent = cache((slug: string) => getEventBySlug(slug));
const loadGuest = cache((eventId: string, token: string) => findGuestByToken(eventId, token));

function occasion(event: EventInvitation, name: string): string {
  switch (event.type) {
    case "boda":
      return `la boda de ${name}`;
    case "xv":
      return `los XV años de ${name}`;
    case "bautizo":
      return `el bautizo de ${name}`;
    default:
      return name;
  }
}

/**
 * The link preview WhatsApp shows when the invitation is shared: names, date and cover photo.
 * With a personal link (?g=) it greets that family by name; nothing else about guests is exposed.
 */
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const event = await loadEvent(params.slug);
  if (!event) return { title: "Invitación no encontrada", robots: robotsFor(false) };

  const name = event.title.trim() || event.hosts.trim() || "nuestro evento";
  const date = longDate(event.dateISO);
  const venue = event.receptionVenue.trim() || event.ceremonyVenue.trim();
  const guest = searchParams.g ? await loadGuest(event.id, searchParams.g) : undefined;

  const title = date ? `${name} — ${date}` : name;
  const when = [date, venue].filter(Boolean).join(" • ");
  const invite = `Te invitamos a ${occasion(event, name)}${when ? ` (${when})` : ""}.`;
  const description = guest
    ? `${guest.name}: ${invite} Toca para ver tu pase y confirmar tu asistencia.`
    : `${invite} Toca para ver la invitación y confirmar tu asistencia.`;

  const cover = /^https:\/\//.test(event.coverImageUrl) ? event.coverImageUrl : DEFAULT_COVER_IMAGE;
  const image = previewImage(cover);
  const sized = image.startsWith("https://images.unsplash.com/"); // previewImage crops these to 1200x630
  // A personal link keeps its own URL, or Facebook/WhatsApp may swap in the generic preview.
  const path = `/e/${event.slug}${guest ? `?g=${encodeURIComponent(guest.token)}` : ""}`;

  return {
    title: { absolute: `${title} | ${SITE_NAME}` },
    description,
    // Customer invitations stay out of search results; only the demos may be indexed.
    robots: robotsFor(!!event.isDemo),
    ...(event.isDemo ? { alternates: { canonical: `/e/${event.slug}` } } : {}),
    openGraph: {
      ...pageOpenGraph({ title, description, path }),
      images: [sized ? { url: image, width: 1200, height: 630, alt: name } : { url: image, alt: name }]
    },
    twitter: { card: "summary_large_image", title, description, images: [image] }
  };
}

export default async function EventInvitationPage({ params, searchParams }: Props) {
  const event = await loadEvent(params.slug);
  if (!event) {
    notFound();
  }

  const guest = searchParams.g ? await loadGuest(event.id, searchParams.g) : undefined;
  // Only names + messages go to the browser, never other guests' tokens or phones.
  const guestbook = event.sections.showGuestbook ? await listGuestbook(event.id) : [];

  return (
    <InvitationView
      event={event}
      initialGuest={guest ? toPublicGuest(guest) : null}
      allConfirmedMessages={guestbook}
      isPreview={searchParams.preview === "1"}
    />
  );
}
