"use client";

import { themes as staticThemes, type ThemeItem } from "@/data/site-data";

export interface WhatsAppLead {
  id: string;
  source: string;
  theme_id?: string | null;
  theme_name?: string | null;
  plan_tier?: string | null;
  price?: number | null;
  second_copy?: boolean;
  couple_names?: string | null;
  message?: string | null;
  created_at: string;
}

export interface SaveInvitationInput {
  id?: string;
  name: string;
  tagline: string;
  description?: string;
  price: number;
  extraVersionPrice?: number;
  coverImage: string;
  iframeUrl?: string | null;
  tags: string[];
  status: "live" | "coming-soon";
}

interface SupabaseInvitationRow {
  id: string;
  name: string;
  tagline: string | null;
  description: string | null;
  price: number;
  price_display: string | null;
  extra_version_price: number | null;
  cover_image: string | null;
  iframe_url: string | null;
  tags: string[] | null;
  status: "live" | "coming-soon" | null;
  featured_rank: number | null;
  created_at: string | null;
}

const LOCAL_INVITES_KEY = "anotype_admin_invitations_v1";
const LOCAL_LEADS_KEY = "anotype_whatsapp_leads_v1";
const DATA_EVENT = "anotype:data-updated";

const SUPABASE_URL = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export function isSupabaseConfigured(): boolean {
  return Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
}

export function formatInr(amount: number): string {
  return `₹${Math.max(0, Math.round(amount)).toLocaleString("en-IN")}`;
}

export function slugifyInvitationId(name: string): string {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || `invite-${Date.now()}`;
}

function supabaseHeaders(extra?: Record<string, string>): Record<string, string> {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

function rowToTheme(row: SupabaseInvitationRow): ThemeItem {
  const price = Number(row.price) || 799;
  const extra = Number(row.extra_version_price) || 299;
  return {
    id: row.id,
    name: row.name,
    tagline: row.tagline || "Custom interactive digital wedding invitation.",
    description:
      row.description ||
      row.tagline ||
      "Custom interactive digital wedding invitation website with RSVP, event schedule, and Google Maps directions.",
    price,
    priceDisplay: row.price_display || formatInr(price),
    extraVersionPrice: extra,
    extraVersionPriceDisplay: formatInr(extra),
    coverImage: row.cover_image || "/assets/images/misc/landscape.jpg",
    previewImage: row.cover_image || "/assets/images/misc/landscape.jpg",
    iframeUrl: row.iframe_url || null,
    status: row.status === "coming-soon" ? "coming-soon" : "live",
    isCustomCreated: true,
    createdAt: row.created_at || new Date().toISOString(),
    tags: Array.isArray(row.tags) ? row.tags : [],
    popular: price >= 799,
    isNew: true,
    featuredRank: row.featured_rank ?? 1,
    previewMode: row.iframe_url ? "iframe" : "card",
    previewFolder: row.id,
    previewVideo: null,
    secondVersionPrices: {
      copy: extra,
      fresh: 499,
    },
  };
}

function notifyUpdate() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(DATA_EVENT));
  try {
    const ch = new BroadcastChannel("anotype-sync");
    ch.postMessage({ type: "updated", ts: Date.now() });
    ch.close();
  } catch {
    // BroadcastChannel unsupported
  }
}

export function subscribeDataUpdates(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onEvent = () => callback();
  const onStorage = (e: StorageEvent) => {
    if (e.key === LOCAL_INVITES_KEY || e.key === LOCAL_LEADS_KEY) callback();
  };
  window.addEventListener(DATA_EVENT, onEvent);
  window.addEventListener("storage", onStorage);

  let ch: BroadcastChannel | null = null;
  try {
    ch = new BroadcastChannel("anotype-sync");
    ch.onmessage = () => callback();
  } catch {
    ch = null;
  }

  return () => {
    window.removeEventListener(DATA_EVENT, onEvent);
    window.removeEventListener("storage", onStorage);
    ch?.close();
  };
}

function readLocalInvitations(): ThemeItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_INVITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeLocalInvitations(items: ThemeItem[]) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCAL_INVITES_KEY, JSON.stringify(items));
  } catch {
    // Storage quota full
  }
}

export async function fetchCustomInvitations(): Promise<ThemeItem[]> {
  if (!isSupabaseConfigured()) {
    return readLocalInvitations();
  }
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/invitations?select=*&order=created_at.desc`,
      { headers: supabaseHeaders(), cache: "no-store" }
    );
    if (!res.ok) return readLocalInvitations();
    const rows = (await res.json()) as SupabaseInvitationRow[];
    return Array.isArray(rows) ? rows.map(rowToTheme) : [];
  } catch {
    return readLocalInvitations();
  }
}

export function mergeWithStaticThemes(customItems: ThemeItem[]): ThemeItem[] {
  if (customItems.length === 0) return staticThemes;
  const customMap = new Map(customItems.map((item) => [item.id, item]));
  const remainingStatic = staticThemes.filter((t) => !customMap.has(t.id));
  return [...customItems, ...remainingStatic];
}

export async function findInvitationById(id: string): Promise<ThemeItem | null> {
  const custom = await fetchCustomInvitations();
  const hit = custom.find((t) => t.id === id);
  if (hit) return hit;
  return staticThemes.find((t) => t.id === id) || null;
}

export async function saveInvitation(input: SaveInvitationInput): Promise<{ item: ThemeItem; storageMode: "supabase" | "local" }> {
  const id = (input.id && input.id.trim()) || slugifyInvitationId(input.name);
  const price = Math.max(0, Math.round(Number(input.price) || 799));
  const extra = Math.max(0, Math.round(Number(input.extraVersionPrice) || 299));
  const cleanIframe = input.iframeUrl?.trim() || null;
  const coverImage = input.coverImage?.trim() || "/assets/images/misc/landscape.jpg";

  const item: ThemeItem = {
    id,
    name: input.name.trim(),
    tagline: input.tagline.trim() || "Bespoke digital wedding invitation website.",
    description:
      input.description?.trim() ||
      input.tagline.trim() ||
      "Bespoke digital wedding invitation website with RSVP, schedule, and maps.",
    price,
    priceDisplay: formatInr(price),
    extraVersionPrice: extra,
    extraVersionPriceDisplay: formatInr(extra),
    coverImage,
    previewImage: coverImage,
    iframeUrl: cleanIframe,
    status: input.status,
    isCustomCreated: true,
    createdAt: new Date().toISOString(),
    tags: input.tags.filter(Boolean),
    popular: price >= 799,
    isNew: true,
    featuredRank: 1,
    previewMode: cleanIframe ? "iframe" : "card",
    previewFolder: id,
    previewVideo: null,
    secondVersionPrices: {
      copy: extra,
      fresh: 499,
    },
  };

  if (isSupabaseConfigured()) {
    const payload = {
      id: item.id,
      name: item.name,
      tagline: item.tagline,
      description: item.description,
      price: item.price,
      price_display: item.priceDisplay,
      extra_version_price: item.extraVersionPrice,
      cover_image: item.coverImage,
      iframe_url: item.iframeUrl,
      tags: item.tags,
      status: item.status,
      featured_rank: 1,
    };

    const res = await fetch(`${SUPABASE_URL}/rest/v1/invitations?on_conflict=id`, {
      method: "POST",
      headers: supabaseHeaders({ Prefer: "resolution=merge-duplicates,return=representation" }),
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const errTxt = await res.text();
      throw new Error(`Supabase save failed (${res.status}): ${errTxt}`);
    }
    notifyUpdate();
    return { item, storageMode: "supabase" };
  }

  const current = readLocalInvitations().filter((existing) => existing.id !== item.id);
  writeLocalInvitations([item, ...current]);
  notifyUpdate();
  return { item, storageMode: "local" };
}

export async function deleteInvitation(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/invitations?id=eq.${encodeURIComponent(id)}`,
      { method: "DELETE", headers: supabaseHeaders() }
    );
    if (!res.ok) {
      throw new Error(`Supabase delete failed (${res.status})`);
    }
    notifyUpdate();
    return;
  }

  const next = readLocalInvitations().filter((item) => item.id !== id);
  writeLocalInvitations(next);
  notifyUpdate();
}

export async function compressImageToWebp(
  file: File
): Promise<{ blob: Blob; dataUrl: string; fileName: string }> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = objectUrl;
    await img.decode();

    const maxWidth = 900;
    const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");

    ctx.drawImage(img, 0, 0, w, h);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("WebP encoding failed"))),
        "image/webp",
        0.82
      );
    });

    const dataUrl = await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(String(reader.result || ""));
      reader.readAsDataURL(blob);
    });

    const base = file.name.replace(/\.[^.]+$/, "").replace(/[^a-z0-9-_]+/gi, "-").toLowerCase();
    return {
      blob,
      dataUrl,
      fileName: `${base || "invite"}-${Date.now()}.webp`,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function uploadInvitationImage(
  file: File
): Promise<{ url: string; mode: "supabase" | "local"; sizeKb: number }> {
  const { blob, dataUrl, fileName } = await compressImageToWebp(file);
  const sizeKb = Math.max(1, Math.round(blob.size / 1024));

  if (isSupabaseConfigured()) {
    const objectPath = `covers/${fileName}`;
    const res = await fetch(`${SUPABASE_URL}/storage/v1/object/template-images/${objectPath}`, {
      method: "POST",
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "image/webp",
        "x-upsert": "true",
      },
      body: blob,
    });

    if (!res.ok) {
      const err = await res.text();
      throw new Error(`Storage upload failed (${res.status}): ${err}`);
    }

    return {
      url: `${SUPABASE_URL}/storage/v1/object/public/template-images/${objectPath}`,
      mode: "supabase",
      sizeKb,
    };
  }

  return {
    url: dataUrl,
    mode: "local",
    sizeKb,
  };
}

function readLocalLeads(): WhatsAppLead[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_LEADS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function trackWhatsAppClick(payload: {
  source: string;
  themeId?: string | null;
  themeName?: string | null;
  planTier?: string | null;
  price?: number | null;
  secondCopy?: boolean;
  coupleNames?: string | null;
  message?: string | null;
}): void {
  if (typeof window === "undefined") return;

  const entry: WhatsAppLead = {
    id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    source: payload.source,
    theme_id: payload.themeId || null,
    theme_name: payload.themeName || null,
    plan_tier: payload.planTier || null,
    price: payload.price ?? null,
    second_copy: Boolean(payload.secondCopy),
    couple_names: payload.coupleNames || null,
    message: payload.message || null,
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    fetch(`${SUPABASE_URL}/rest/v1/whatsapp_leads`, {
      method: "POST",
      keepalive: true,
      headers: supabaseHeaders({ Prefer: "return=minimal" }),
      body: JSON.stringify({
        source: entry.source,
        theme_id: entry.theme_id,
        theme_name: entry.theme_name,
        plan_tier: entry.plan_tier,
        price: entry.price,
        second_copy: entry.second_copy,
        couple_names: entry.couple_names,
        message: entry.message,
      }),
    }).catch(() => {});
  } else {
    try {
      const existing = readLocalLeads();
      window.localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify([entry, ...existing].slice(0, 500)));
    } catch {
      // Ignore storage quota
    }
  }

  notifyUpdate();
}

export async function fetchWhatsAppLeads(): Promise<WhatsAppLead[]> {
  if (!isSupabaseConfigured()) {
    return readLocalLeads();
  }
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/whatsapp_leads?select=*&order=created_at.desc&limit=500`,
      { headers: supabaseHeaders(), cache: "no-store" }
    );
    if (!res.ok) return readLocalLeads();
    const rows = (await res.json()) as WhatsAppLead[];
    return Array.isArray(rows) ? rows : [];
  } catch {
    return readLocalLeads();
  }
}
