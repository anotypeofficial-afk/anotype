"use client";

import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { FONT_VAR_CLASSES, themes as staticThemes, type ThemeItem } from "@/data/site-data";
import { BRAND } from "@/config/brand";
import {
  deleteInvitation,
  fetchCustomInvitations,
  fetchWhatsAppLeads,
  formatInr,
  isSupabaseConfigured,
  mergeWithStaticThemes,
  saveInvitation,
  slugifyInvitationId,
  subscribeDataUpdates,
  uploadInvitationImage,
  type WhatsAppLead,
} from "@/lib/anotype-backend";
import { getPreviewHref } from "@/lib/use-invitations";

const PRESET_PRICES = [
  { label: "Classic · ₹599", value: 599 },
  { label: "Premium · ₹799", value: 799 },
  { label: "Custom · ₹1,999", value: 1999 },
];

const ADMIN_PIN = process.env.NEXT_PUBLIC_ADMIN_PIN || "";
const PIN_STORAGE_KEY = "anotype_admin_unlocked_v1";

function formatLeadTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export default function AdminDashboardPage() {
  const [unlocked, setUnlocked] = useState(!ADMIN_PIN);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");

  const [customInvites, setCustomInvites] = useState<ThemeItem[]>([]);
  const [leads, setLeads] = useState<WhatsAppLead[]>([]);
  const [loading, setLoading] = useState(true);

  // Builder form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [slugId, setSlugId] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [tagline, setTagline] = useState("");
  const [price, setPrice] = useState<number>(799);
  const [extraPrice, setExtraPrice] = useState<number>(299);
  const [tagsText, setTagsText] = useState("Royal, Floral, Music");
  const [coverImage, setCoverImage] = useState("");
  const [iframeUrl, setIframeUrl] = useState("");
  const [status, setStatus] = useState<"live" | "coming-soon">("live");

  const [uploadingImg, setUploadingImg] = useState(false);
  const [uploadMeta, setUploadMeta] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [iframeKey, setIframeKey] = useState(0);
  const [previewTab, setPreviewTab] = useState<"phone" | "card">("phone");
  const [showAllThemes, setShowAllThemes] = useState(false);
  const [showSetupBox, setShowSetupBox] = useState(false);

  const cloudActive = isSupabaseConfigured();

  useEffect(() => {
    if (!ADMIN_PIN) return;
    try {
      if (window.sessionStorage.getItem(PIN_STORAGE_KEY) === "1") {
        setUnlocked(true);
      }
    } catch {
      // ignore
    }
  }, []);

  const loadAll = async () => {
    const [inv, ld] = await Promise.all([fetchCustomInvitations(), fetchWhatsAppLeads()]);
    setCustomInvites(inv);
    setLeads(ld);
    setLoading(false);
  };

  useEffect(() => {
    loadAll();
    return subscribeDataUpdates(loadAll);
  }, []);

  const allMerged = useMemo(() => mergeWithStaticThemes(customInvites), [customInvites]);

  const displayedInvites = useMemo(
    () => (showAllThemes ? allMerged : customInvites),
    [showAllThemes, allMerged, customInvites]
  );

  const stats = useMemo(() => {
    const now = new Date();
    const todayKey = now.toISOString().slice(0, 10);
    const todayCount = leads.filter((l) => (l.created_at || "").startsWith(todayKey)).length;

    const themeCounts: Record<string, number> = {};
    const planCounts: Record<string, number> = {};
    leads.forEach((l) => {
      if (l.theme_name) themeCounts[l.theme_name] = (themeCounts[l.theme_name] || 0) + 1;
      if (l.plan_tier) planCounts[l.plan_tier] = (planCounts[l.plan_tier] || 0) + 1;
    });

    const topTheme = Object.entries(themeCounts).sort((a, b) => b[1] - a[1])[0];
    const topPlan = Object.entries(planCounts).sort((a, b) => b[1] - a[1])[0];
    const liveCount = customInvites.filter((i) => i.status === "live").length;

    return {
      totalLeads: leads.length,
      todayCount,
      liveCount,
      totalCatalog: allMerged.length,
      topTheme: topTheme ? `${topTheme[0]} (${topTheme[1]})` : "No clicks yet",
      topPlan: topPlan ? `${topPlan[0]} (${topPlan[1]})` : "No clicks yet",
      themeCounts,
    };
  }, [leads, customInvites, allMerged.length]);

  const handlePinSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      setUnlocked(true);
      setPinError("");
      try {
        window.sessionStorage.setItem(PIN_STORAGE_KEY, "1");
      } catch {
        // ignore
      }
    } else {
      setPinError("Incorrect Admin PIN.");
    }
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setSlugId("");
    setSlugTouched(false);
    setTagline("");
    setPrice(799);
    setExtraPrice(299);
    setTagsText("Royal, Floral, Music");
    setCoverImage("");
    setIframeUrl("");
    setStatus("live");
    setUploadMeta("");
  };

  const handleNameChange = (val: string) => {
    setName(val);
    if (!editingId && !slugTouched) {
      setSlugId(slugifyInvitationId(val));
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    setNotice(null);
    try {
      const res = await uploadInvitationImage(file);
      setCoverImage(res.url);
      setUploadMeta(
        `${res.sizeKb} KB WebP · ${res.mode === "supabase" ? "Saved to Supabase Storage" : "Saved locally"}`
      );
    } catch (err) {
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Image upload failed",
      });
    } finally {
      setUploadingImg(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setNotice({ kind: "err", text: "Please enter a template / invitation name." });
      return;
    }
    setSaving(true);
    setNotice(null);
    try {
      const parsedTags = tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const finalId = editingId || slugId.trim() || slugifyInvitationId(name);
      const { item, storageMode } = await saveInvitation({
        id: finalId,
        name,
        tagline,
        price,
        extraVersionPrice: extraPrice,
        coverImage,
        iframeUrl,
        tags: parsedTags,
        status,
      });

      await loadAll();
      setNotice({
        kind: "ok",
        text: `Published "${item.name}" (${item.priceDisplay}) directly to website (${
          storageMode === "supabase" ? "Supabase Cloud" : "Local Browser Store"
        })!`,
      });
      resetForm();
    } catch (err) {
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Could not save invitation.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (item: ThemeItem) => {
    setEditingId(item.id);
    setName(item.name);
    setSlugId(item.id);
    setSlugTouched(true);
    setTagline(item.tagline);
    setPrice(item.price);
    setExtraPrice(item.extraVersionPrice || 299);
    setTagsText(item.tags.join(", "));
    setCoverImage(
      item.coverImage && item.coverImage !== "/assets/images/misc/landscape.jpg"
        ? item.coverImage
        : ""
    );
    setIframeUrl(item.iframeUrl || "");
    setStatus(item.status === "coming-soon" ? "coming-soon" : "live");
    setUploadMeta("");
    setNotice(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string, itemName: string) => {
    if (!window.confirm(`Remove "${itemName}" from your studio invitations?`)) return;
    try {
      await deleteInvitation(id);
      if (editingId === id) resetForm();
      await loadAll();
      setNotice({ kind: "ok", text: `Removed "${itemName}".` });
    } catch (err) {
      setNotice({
        kind: "err",
        text: err instanceof Error ? err.message : "Could not delete invitation.",
      });
    }
  };

  const resolvedIframe = iframeUrl.trim();
  const hasValidIframe = /^https?:\/\/|^\/|^data:/i.test(resolvedIframe);
  const previewTitle = name.trim() || "Royal Heritage Invite";
  const previewPrice = formatInr(price || 799);
  const previewImg = coverImage.trim() || "";

  if (!unlocked) {
    return (
      <div
        className={`nv ${FONT_VAR_CLASSES}`}
        style={{
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          padding: "24px",
        }}
      >
        <form
          onSubmit={handlePinSubmit}
          style={{
            width: "min(400px, 100%)",
            background: "var(--card, #fcfbf9)",
            border: "1px solid var(--line, #e0ded8)",
            borderRadius: "24px",
            padding: "32px 28px",
            boxShadow: "0 30px 60px -40px rgba(15,32,56,.25)",
            display: "grid",
            gap: "14px",
          }}
        >
          <img
            src="/assets/images/logo/anotype-logo.png"
            alt="ANOTYPE"
            width={456}
            height={98}
            style={{ height: "26px", width: "auto" }}
          />
          <h1 className="nv-h2" style={{ fontSize: "28px", margin: "4px 0 0" }}>
            Admin Studio
          </h1>
          <p style={{ margin: 0, color: "var(--soft)", fontSize: "14px" }}>
            Enter your studio passcode to manage templates and WhatsApp order counts.
          </p>
          <input
            type="password"
            value={pinInput}
            onChange={(e) => setPinInput(e.target.value)}
            placeholder="Studio PIN"
            required
            style={{
              height: "44px",
              padding: "0 14px",
              borderRadius: "12px",
              border: "1px solid var(--line)",
              background: "#fff",
              fontSize: "15px",
            }}
          />
          {pinError && (
            <p style={{ margin: 0, color: "#b4232f", fontSize: "13px", fontWeight: 700 }}>
              {pinError}
            </p>
          )}
          <button type="submit" className="nv-btn" style={{ justifyContent: "center" }}>
            Unlock Admin Studio →
          </button>
          <Link href="/" style={{ fontSize: "13px", color: "var(--soft)", textAlign: "center" }}>
            ← Back to website
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div
      className={`nv ${FONT_VAR_CLASSES}`}
      id="nv"
      style={{ minHeight: "100dvh", background: "var(--paper, #f6f5f2)" }}
    >
      {/* Top Studio Bar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(246, 245, 242, 0.94)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid var(--line, #e0ded8)",
        }}
      >
        <div
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "14px 24px",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "12px",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
            <Link href="/" style={{ display: "inline-flex", alignItems: "center" }}>
              <img
                src="/assets/images/logo/anotype-logo.png"
                alt="ANOTYPE"
                width={456}
                height={98}
                style={{ height: "24px", width: "auto" }}
              />
            </Link>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 900,
                letterSpacing: ".14em",
                textTransform: "uppercase",
                padding: "4px 10px",
                borderRadius: "6px",
                background: "#0f2038",
                color: "#f6f5f2",
              }}
            >
              Admin Studio
            </span>
            <span
              style={{
                fontSize: "12px",
                fontWeight: 700,
                padding: "4px 10px",
                borderRadius: "999px",
                background: cloudActive ? "#e6f4ea" : "#fdf4dc",
                color: cloudActive ? "#137333" : "#7c580c",
                border: `1px solid ${cloudActive ? "#b7e1c4" : "#e8d294"}`,
              }}
            >
              {cloudActive ? "● Supabase Cloud Connected" : "● Local Preview Mode (No DB Keys Yet)"}
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => setShowSetupBox((v) => !v)}
              style={{
                height: "36px",
                padding: "0 14px",
                borderRadius: "999px",
                border: "1px solid var(--line, #e0ded8)",
                background: "#fcfbf9",
                color: "#0f2038",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {showSetupBox ? "Hide Backend Setup" : "Backend Setup Guide"}
            </button>
            <Link
              href="/wedding-invitation-templates"
              style={{
                height: "36px",
                padding: "0 14px",
                borderRadius: "999px",
                border: "1px solid var(--line, #e0ded8)",
                background: "#fcfbf9",
                color: "#0f2038",
                fontSize: "13px",
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              View Templates ↗
            </Link>
            <Link
              href="/"
              style={{
                height: "36px",
                padding: "0 16px",
                borderRadius: "999px",
                background: "#0f2038",
                color: "#f6f5f2",
                fontSize: "13px",
                fontWeight: 700,
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              Live Website ↗
            </Link>
          </div>
        </div>
      </header>

      <main
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "28px 24px 72px",
          display: "grid",
          gap: "28px",
        }}
      >
        {/* Optional Supabase Setup Helper */}
        {showSetupBox && (
          <section
            style={{
              background: "#0f2038",
              color: "#f6f5f2",
              borderRadius: "20px",
              padding: "22px 24px",
              display: "grid",
              gap: "10px",
            }}
          >
            <b style={{ fontSize: "16px", color: "#e8cf91" }}>
              Connect Live Supabase Backend (Images + Invitations + Cross-Device WhatsApp Counter)
            </b>
            <p style={{ margin: 0, fontSize: "13.5px", color: "#d5dce6", lineHeight: 1.55 }}>
              1. Create a free project on <b>supabase.com</b> → open <b>SQL Editor</b> → run the file{" "}
              <code>supabase/schema.sql</code> from this project (creates{" "}
              <code>invitations</code>, <code>whatsapp_leads</code> tables &amp;{" "}
              <code>template-images</code> public image bucket).
              <br />
              2. Copy <b>Project URL</b> &amp; <b>anon public key</b> from{" "}
              <i>Project Settings → API</i> into <code>.env.local</code>:
              <br />
              <code>NEXT_PUBLIC_SUPABASE_URL=...</code> and{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY=...</code> (and <code>NEXT_PUBLIC_ADMIN_PIN=</code>{" "}
              to lock <code>/admin</code>), then rebuild!
            </p>
          </section>
        )}

        {/* KPI Analytics Row */}
        <section
          aria-label="WhatsApp and Studio metrics"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
            gap: "14px",
          }}
        >
          {[
            {
              label: "WhatsApp Order Clicks",
              value: String(stats.totalLeads),
              sub: `+${stats.todayCount} today · ${BRAND.whatsappDisplay}`,
            },
            {
              label: "Studio Invitations Added",
              value: String(customInvites.length),
              sub: `${stats.liveCount} live · ${stats.totalCatalog} total catalog`,
            },
            {
              label: "Most Clicked Theme",
              value: stats.topTheme,
              sub: "Tracked across cards & previews",
            },
            {
              label: "Most Selected Plan",
              value: stats.topPlan,
              sub: "Classic ₹599 · Premium ₹799 · Custom ₹1,999",
            },
          ].map((card) => (
            <div
              key={card.label}
              style={{
                background: "#fcfbf9",
                border: "1px solid var(--line, #e0ded8)",
                borderRadius: "18px",
                padding: "18px 20px",
                boxShadow: "0 14px 30px -26px rgba(15,32,56,0.35)",
              }}
            >
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 800,
                  letterSpacing: ".12em",
                  textTransform: "uppercase",
                  color: "var(--soft, #505a68)",
                }}
              >
                {card.label}
              </div>
              <div
                style={{
                  marginTop: "6px",
                  fontFamily: "var(--nv-playfair), Georgia, serif",
                  fontSize: "26px",
                  fontWeight: 600,
                  color: "#0f2038",
                  lineHeight: 1.15,
                  wordBreak: "break-word",
                }}
              >
                {loading ? "…" : card.value}
              </div>
              <div style={{ marginTop: "6px", fontSize: "12.5px", color: "var(--mute, #7e8794)" }}>
                {card.sub}
              </div>
            </div>
          ))}
        </section>

        {/* Main Split Builder: Left Form + Right Live Mobile Iframe Frame */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "24px",
            alignItems: "start",
          }}
        >
          {/* Left: Form */}
          <form
            onSubmit={handleSubmit}
            style={{
              background: "#fcfbf9",
              border: "1px solid var(--line, #e0ded8)",
              borderRadius: "24px",
              padding: "26px",
              display: "grid",
              gap: "16px",
              boxShadow: "0 24px 50px -36px rgba(15,32,56,0.28)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "11px",
                    fontWeight: 800,
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: "#8c6b1c",
                  }}
                >
                  {editingId ? `Editing · ${editingId}` : "New Invitation Template"}
                </p>
                <h1
                  style={{
                    margin: "4px 0 0",
                    fontFamily: "var(--nv-playfair), Georgia, serif",
                    fontSize: "28px",
                    color: "#0f2038",
                  }}
                >
                  {editingId ? "Update Invitation" : "Add New Invitation"}
                </h1>
              </div>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  style={{
                    border: "1px solid var(--line)",
                    background: "#fff",
                    borderRadius: "999px",
                    padding: "6px 14px",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Cancel Edit
                </button>
              )}
            </div>

            {notice && (
              <div
                style={{
                  padding: "12px 14px",
                  borderRadius: "12px",
                  fontSize: "13.5px",
                  fontWeight: 600,
                  background: notice.kind === "ok" ? "#e6f4ea" : "#fbecec",
                  color: notice.kind === "ok" ? "#137333" : "#b4232f",
                  border: `1px solid ${notice.kind === "ok" ? "#b7e1c4" : "#f3c5c5"}`,
                }}
              >
                {notice.text}
              </div>
            )}

            {/* Cover Image Upload */}
            <div style={{ display: "grid", gap: "8px" }}>
              <label style={{ fontSize: "13px", fontWeight: 700, color: "#0f2038" }}>
                1. Website Card Cover Image (Saved to Storage Bucket)
              </label>
              <div
                style={{
                  display: "flex",
                  gap: "14px",
                  alignItems: "center",
                  flexWrap: "wrap",
                  padding: "12px",
                  borderRadius: "14px",
                  border: "1px dashed #c8a545",
                  background: "#faf7ef",
                }}
              >
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "12px",
                    overflow: "hidden",
                    background: "#0f2038",
                    flex: "none",
                    display: "grid",
                    placeItems: "center",
                    color: "#e8cf91",
                    fontSize: "11px",
                    textAlign: "center",
                  }}
                >
                  {previewImg ? (
                    <img
                      src={previewImg}
                      alt="Cover preview"
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    <span>No Image</span>
                  )}
                </div>
                <div style={{ flex: 1, minWidth: "180px", display: "grid", gap: "6px" }}>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    style={{ fontSize: "13px" }}
                  />
                  <span style={{ fontSize: "12px", color: "var(--soft)" }}>
                    {uploadingImg
                      ? "Compressing & uploading WebP…"
                      : uploadMeta || "Auto-compressed to WebP & saved cleanly."}
                  </span>
                </div>
              </div>
              <input
                type="url"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="Or paste an image URL (https://...)"
                style={{
                  height: "40px",
                  padding: "0 12px",
                  borderRadius: "10px",
                  border: "1px solid var(--line)",
                  background: "#fff",
                  fontSize: "13.5px",
                }}
              />
            </div>

            {/* Mobile Frame Iframe URL */}
            <div style={{ display: "grid", gap: "6px" }}>
              <label style={{ fontSize: "13px", fontWeight: 700, color: "#0f2038" }}>
                2. Live Mobile Frame Iframe URL (Right Side Phone Preview)
              </label>
              <input
                type="url"
                value={iframeUrl}
                onChange={(e) => setIframeUrl(e.target.value)}
                placeholder="https://anotype.com/demos/royal-haveli/ (or any live invite URL)"
                style={{
                  height: "42px",
                  padding: "0 14px",
                  borderRadius: "12px",
                  border: "1px solid var(--line)",
                  background: "#fff",
                  fontSize: "14px",
                }}
              />
              <small style={{ color: "var(--soft)", fontSize: "12px" }}>
                Pasting a live invite URL loads it directly inside the mobile phone frame on the
                right and on the frontend preview page.
              </small>
            </div>

            {/* Template Name & Slug */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "12px",
              }}
            >
              <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 700 }}>
                <span>3. Template / Invite Name *</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  placeholder="e.g. Udaipur Royal Haveli"
                  style={{
                    height: "42px",
                    padding: "0 14px",
                    borderRadius: "12px",
                    border: "1px solid var(--line)",
                    background: "#fff",
                    fontSize: "14px",
                  }}
                />
              </label>
              <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 700 }}>
                <span>URL ID / Slug</span>
                <input
                  type="text"
                  value={slugId}
                  disabled={Boolean(editingId)}
                  onChange={(e) => {
                    setSlugTouched(true);
                    setSlugId(slugifyInvitationId(e.target.value));
                  }}
                  placeholder="udaipur-royal-haveli"
                  style={{
                    height: "42px",
                    padding: "0 14px",
                    borderRadius: "12px",
                    border: "1px solid var(--line)",
                    background: editingId ? "#f2f0ec" : "#fff",
                    fontSize: "13.5px",
                  }}
                />
              </label>
            </div>

            {/* Price Tiers & Second Copy */}
            <div style={{ display: "grid", gap: "8px" }}>
              <span style={{ fontSize: "13px", fontWeight: 700, color: "#0f2038" }}>
                4. Price (Appears directly on Frontend Cards &amp; WhatsApp Message)
              </span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {PRESET_PRICES.map((preset) => {
                  const active = price === preset.value;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => setPrice(preset.value)}
                      style={{
                        height: "36px",
                        padding: "0 14px",
                        borderRadius: "999px",
                        border: active ? "1px solid #0f2038" : "1px solid var(--line)",
                        background: active ? "#0f2038" : "#fff",
                        color: active ? "#f6f5f2" : "#0f2038",
                        fontSize: "13px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "12px",
                  marginTop: "4px",
                }}
              >
                <label style={{ display: "grid", gap: "5px", fontSize: "12.5px", color: "var(--soft)" }}>
                  <span>Custom Price (₹)</span>
                  <input
                    type="number"
                    min={0}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value) || 0)}
                    style={{
                      height: "40px",
                      padding: "0 12px",
                      borderRadius: "10px",
                      border: "1px solid var(--line)",
                      background: "#fff",
                      fontSize: "14px",
                    }}
                  />
                </label>
                <label style={{ display: "grid", gap: "5px", fontSize: "12.5px", color: "var(--soft)" }}>
                  <span>Second Family Copy (₹)</span>
                  <input
                    type="number"
                    min={0}
                    value={extraPrice}
                    onChange={(e) => setExtraPrice(Number(e.target.value) || 0)}
                    style={{
                      height: "40px",
                      padding: "0 12px",
                      borderRadius: "10px",
                      border: "1px solid var(--line)",
                      background: "#fff",
                      fontSize: "14px",
                    }}
                  />
                </label>
              </div>
            </div>

            {/* Tagline & Tags */}
            <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 700 }}>
              <span>5. Short Tagline</span>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                placeholder="Palace arches, gold foil seal & soulful instrumental music."
                style={{
                  height: "42px",
                  padding: "0 14px",
                  borderRadius: "12px",
                  border: "1px solid var(--line)",
                  background: "#fff",
                  fontSize: "14px",
                }}
              />
            </label>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "12px",
                alignItems: "end",
              }}
            >
              <label style={{ display: "grid", gap: "6px", fontSize: "13px", fontWeight: 700 }}>
                <span>Tags (comma separated)</span>
                <input
                  type="text"
                  value={tagsText}
                  onChange={(e) => setTagsText(e.target.value)}
                  placeholder="Royal, Palace, Navy & Gold"
                  style={{
                    height: "42px",
                    padding: "0 14px",
                    borderRadius: "12px",
                    border: "1px solid var(--line)",
                    background: "#fff",
                    fontSize: "13.5px",
                  }}
                />
              </label>

              <div style={{ display: "grid", gap: "6px" }}>
                <span style={{ fontSize: "13px", fontWeight: 700 }}>Visibility</span>
                <div style={{ display: "flex", border: "1px solid var(--line)", borderRadius: "12px", overflow: "hidden" }}>
                  {(["live", "coming-soon"] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStatus(s)}
                      style={{
                        height: "40px",
                        padding: "0 12px",
                        border: 0,
                        background: status === s ? "#0f2038" : "#fff",
                        color: status === s ? "#f6f5f2" : "#505a68",
                        fontSize: "12.5px",
                        fontWeight: 700,
                        cursor: "pointer",
                      }}
                    >
                      {s === "live" ? "Live" : "Soon"}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving || uploadingImg}
              className="nv-btn"
              style={{ justifyContent: "center", width: "100%", marginTop: "6px" }}
            >
              {saving
                ? "Publishing to Frontend…"
                : editingId
                ? "Update & Publish Live →"
                : "Save & Publish to Frontend →"}
            </button>
          </form>

          {/* Right: Live Mobile Frame (Iframe) + Card Preview */}
          <div
            style={{
              background: "#fcfbf9",
              border: "1px solid var(--line, #e0ded8)",
              borderRadius: "24px",
              padding: "24px",
              display: "grid",
              gap: "18px",
              justifyItems: "center",
              boxShadow: "0 24px 50px -36px rgba(15,32,56,0.28)",
            }}
          >
            <div
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "8px",
              }}
            >
              <div style={{ display: "flex", gap: "6px" }}>
                <button
                  type="button"
                  onClick={() => setPreviewTab("phone")}
                  style={{
                    height: "34px",
                    padding: "0 14px",
                    borderRadius: "999px",
                    border: "1px solid var(--line)",
                    background: previewTab === "phone" ? "#0f2038" : "#fff",
                    color: previewTab === "phone" ? "#f6f5f2" : "#0f2038",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Mobile Frame (Iframe)
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewTab("card")}
                  style={{
                    height: "34px",
                    padding: "0 14px",
                    borderRadius: "999px",
                    border: "1px solid var(--line)",
                    background: previewTab === "card" ? "#0f2038" : "#fff",
                    color: previewTab === "card" ? "#f6f5f2" : "#0f2038",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Website Card Preview
                </button>
              </div>

              {hasValidIframe && previewTab === "phone" && (
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={() => setIframeKey((k) => k + 1)}
                    style={{
                      height: "32px",
                      padding: "0 10px",
                      borderRadius: "8px",
                      border: "1px solid var(--line)",
                      background: "#fff",
                      fontSize: "12px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    ↻ Reload
                  </button>
                  <a
                    href={resolvedIframe}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      height: "32px",
                      padding: "0 10px",
                      borderRadius: "8px",
                      border: "1px solid var(--line)",
                      background: "#fff",
                      color: "#0f2038",
                      fontSize: "12px",
                      fontWeight: 700,
                      display: "inline-flex",
                      alignItems: "center",
                    }}
                  >
                    Open ↗
                  </a>
                </div>
              )}
            </div>

            {previewTab === "phone" ? (
              <div
                style={{
                  width: "288px",
                  height: "576px",
                  borderRadius: "42px",
                  background: "#131c29",
                  padding: "11px",
                  boxShadow:
                    "0 40px 70px -28px rgba(15,32,56,0.55), inset 0 0 0 1px rgba(255,255,255,0.14)",
                  position: "relative",
                }}
              >
                {/* Notch */}
                <div
                  style={{
                    position: "absolute",
                    top: "17px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "76px",
                    height: "20px",
                    borderRadius: "999px",
                    background: "#090d14",
                    zIndex: 4,
                  }}
                />
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "32px",
                    overflow: "hidden",
                    background: "#0f2038",
                    position: "relative",
                  }}
                >
                  {hasValidIframe ? (
                    <iframe
                      key={`${resolvedIframe}-${iframeKey}`}
                      src={resolvedIframe}
                      title={`${previewTitle} live preview`}
                      style={{ width: "100%", height: "100%", border: 0, background: "#fff" }}
                      loading="lazy"
                    />
                  ) : (
                    <div
                      style={{
                        width: "100%",
                        height: "100%",
                        position: "relative",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "flex-end",
                        alignItems: "center",
                        textAlign: "center",
                        padding: "24px 18px 34px",
                        color: "#fffdf9",
                      }}
                    >
                      {previewImg && (
                        <img
                          src={previewImg}
                          alt={previewTitle}
                          style={{
                            position: "absolute",
                            inset: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      )}
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "linear-gradient(180deg, rgba(15,32,56,0.28) 0%, rgba(15,32,56,0.82) 100%)",
                        }}
                      />
                      <span
                        style={{
                          position: "relative",
                          zIndex: 2,
                          fontSize: "10px",
                          fontWeight: 700,
                          letterSpacing: ".18em",
                          textTransform: "uppercase",
                          padding: "5px 12px",
                          borderRadius: "999px",
                          border: "1px solid rgba(200,165,69,0.55)",
                          background: "rgba(200,165,69,0.18)",
                          color: "#f5edd4",
                          marginBottom: "14px",
                        }}
                      >
                        Paste Iframe URL on Left
                      </span>
                      <b
                        style={{
                          position: "relative",
                          zIndex: 2,
                          fontFamily: "var(--nv-playfair), Georgia, serif",
                          fontSize: "24px",
                          fontWeight: 500,
                        }}
                      >
                        {previewTitle}
                      </b>
                      <small style={{ position: "relative", zIndex: 2, opacity: 0.85, marginTop: "6px" }}>
                        {previewPrice} · {status === "live" ? "Live" : "Coming Soon"}
                      </small>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div
                style={{
                  width: "min(300px, 100%)",
                  background: "#fcfbf9",
                  border: "1px solid var(--line)",
                  borderRadius: "20px",
                  overflow: "hidden",
                  boxShadow: "0 20px 44px -26px rgba(15,32,56,0.35)",
                }}
              >
                <div
                  style={{
                    aspectRatio: "4 / 5",
                    background: "linear-gradient(160deg, #0f2038, #193254)",
                    position: "relative",
                  }}
                >
                  {previewImg ? (
                    <img
                      src={previewImg}
                      alt={previewTitle}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  ) : (
                    <div
                      style={{
                        height: "100%",
                        display: "grid",
                        placeItems: "center",
                        color: "#e8cf91",
                        fontFamily: "var(--nv-playfair), Georgia, serif",
                        fontSize: "22px",
                        padding: "20px",
                        textAlign: "center",
                      }}
                    >
                      {previewTitle}
                    </div>
                  )}
                  <span
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      fontSize: "11px",
                      fontWeight: 800,
                      padding: "4px 10px",
                      borderRadius: "999px",
                      background: "rgba(252,251,249,0.92)",
                      color: "#0f2038",
                    }}
                  >
                    {status === "live" ? "Live Demo" : "Coming Soon"}
                  </span>
                </div>
                <div style={{ padding: "16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }}>
                    <b style={{ fontFamily: "var(--nv-playfair), Georgia, serif", fontSize: "20px", color: "#0f2038" }}>
                      {previewTitle}
                    </b>
                    <span style={{ fontWeight: 800, color: "#0f2038" }}>{previewPrice}</span>
                  </div>
                  <p style={{ margin: "6px 0 0", fontSize: "13px", color: "var(--soft)" }}>
                    {tagline.trim() || "Bespoke digital wedding invitation website."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Saved Invitations Manager */}
        <section
          style={{
            background: "#fcfbf9",
            border: "1px solid var(--line, #e0ded8)",
            borderRadius: "24px",
            padding: "24px",
            display: "grid",
            gap: "16px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "var(--nv-playfair), Georgia, serif",
                  fontSize: "24px",
                  color: "#0f2038",
                }}
              >
                Your Studio Invitations ({displayedInvites.length})
              </h2>
              <p style={{ margin: "4px 0 0", fontSize: "13px", color: "var(--soft)" }}>
                Custom invitations appear first on the homepage &amp; templates catalog immediately.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllThemes((v) => !v)}
              style={{
                height: "36px",
                padding: "0 14px",
                borderRadius: "999px",
                border: "1px solid var(--line)",
                background: "#fff",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {showAllThemes
                ? `Show Only Custom (${customInvites.length})`
                : `Include Default ${staticThemes.length} Themes`}
            </button>
          </div>

          {displayedInvites.length === 0 ? (
            <div
              style={{
                padding: "28px",
                borderRadius: "16px",
                background: "#f6f5f2",
                textAlign: "center",
                color: "var(--soft)",
                fontSize: "14px",
              }}
            >
              No custom studio invitations added yet. Use the form above to upload your first cover
              image, paste its mobile <code>iframe</code> URL, set a price, and publish live!
            </div>
          ) : (
            <div style={{ display: "grid", gap: "12px" }}>
              {displayedInvites.map((item) => {
                const clicks = stats.themeCounts[item.name] || 0;
                const hasCustomImg =
                  item.coverImage && item.coverImage !== "/assets/images/misc/landscape.jpg";
                return (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "14px",
                      padding: "14px 16px",
                      borderRadius: "16px",
                      border: "1px solid var(--line)",
                      background: "#fff",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "14px", minWidth: "240px", flex: 1 }}>
                      <div
                        style={{
                          width: "56px",
                          height: "56px",
                          borderRadius: "12px",
                          overflow: "hidden",
                          background: "#0f2038",
                          flex: "none",
                          display: "grid",
                          placeItems: "center",
                          color: "#e8cf91",
                          fontSize: "12px",
                          fontWeight: 700,
                        }}
                      >
                        {hasCustomImg ? (
                          <img
                            src={item.coverImage}
                            alt={item.name}
                            style={{ width: "100%", height: "100%", objectFit: "cover" }}
                          />
                        ) : (
                          <span>AN</span>
                        )}
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                          <b style={{ fontSize: "15.5px", color: "#0f2038" }}>{item.name}</b>
                          <span
                            style={{
                              fontSize: "11px",
                              fontWeight: 800,
                              padding: "2px 8px",
                              borderRadius: "999px",
                              background: item.status === "live" ? "#e6f4ea" : "#f2f0ec",
                              color: item.status === "live" ? "#137333" : "#505a68",
                            }}
                          >
                            {item.status === "live" ? "LIVE" : "COMING SOON"}
                          </span>
                          {item.iframeUrl && (
                            <span
                              style={{
                                fontSize: "11px",
                                fontWeight: 700,
                                padding: "2px 8px",
                                borderRadius: "999px",
                                background: "#eaeef4",
                                color: "#0f2038",
                              }}
                            >
                              Iframe Ready
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: "12.5px", color: "var(--soft)", marginTop: "3px" }}>
                          {item.priceDisplay} · ID: <code>{item.id}</code> ·{" "}
                          <b>{clicks} WhatsApp clicks</b>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                      <Link
                        href={getPreviewHref(item)}
                        target="_blank"
                        style={{
                          height: "34px",
                          padding: "0 12px",
                          borderRadius: "999px",
                          border: "1px solid var(--line)",
                          background: "#fcfbf9",
                          color: "#0f2038",
                          fontSize: "12.5px",
                          fontWeight: 700,
                          display: "inline-flex",
                          alignItems: "center",
                        }}
                      >
                        Preview ↗
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                        style={{
                          height: "34px",
                          padding: "0 12px",
                          borderRadius: "999px",
                          border: "1px solid #0f2038",
                          background: "#0f2038",
                          color: "#f6f5f2",
                          fontSize: "12.5px",
                          fontWeight: 700,
                          cursor: "pointer",
                        }}
                      >
                        Edit
                      </button>
                      {item.isCustomCreated && (
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id, item.name)}
                          style={{
                            height: "34px",
                            padding: "0 12px",
                            borderRadius: "999px",
                            border: "1px solid #f0c2c2",
                            background: "#fbecec",
                            color: "#b4232f",
                            fontSize: "12.5px",
                            fontWeight: 700,
                            cursor: "pointer",
                          }}
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Recent WhatsApp Leads Log */}
        <section
          style={{
            background: "#fcfbf9",
            border: "1px solid var(--line, #e0ded8)",
            borderRadius: "24px",
            padding: "24px",
            display: "grid",
            gap: "14px",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: "var(--nv-playfair), Georgia, serif",
              fontSize: "24px",
              color: "#0f2038",
            }}
          >
            WhatsApp Click &amp; Order Counter Log ({leads.length})
          </h2>

          {leads.length === 0 ? (
            <p style={{ margin: 0, color: "var(--soft)", fontSize: "14px" }}>
              Every click on any &ldquo;Order on WhatsApp&rdquo; button across your website is
              logged here automatically with the selected plan, price, theme, and couple names.
            </p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  fontSize: "13.5px",
                  textAlign: "left",
                }}
              >
                <thead>
                  <tr style={{ borderBottom: "1px solid var(--line)", color: "var(--soft)" }}>
                    <th style={{ padding: "8px 10px" }}>Time</th>
                    <th style={{ padding: "8px 10px" }}>Source Button</th>
                    <th style={{ padding: "8px 10px" }}>Design / Theme</th>
                    <th style={{ padding: "8px 10px" }}>Plan &amp; Price</th>
                    <th style={{ padding: "8px 10px" }}>Couple Names</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.slice(0, 50).map((lead) => (
                    <tr key={lead.id} style={{ borderBottom: "1px solid rgba(15,32,56,0.06)" }}>
                      <td style={{ padding: "9px 10px", whiteSpace: "nowrap", color: "var(--soft)" }}>
                        {formatLeadTime(lead.created_at)}
                      </td>
                      <td style={{ padding: "9px 10px", fontWeight: 700, color: "#0f2038" }}>
                        {lead.source}
                      </td>
                      <td style={{ padding: "9px 10px" }}>{lead.theme_name || "—"}</td>
                      <td style={{ padding: "9px 10px", fontWeight: 700 }}>
                        {lead.plan_tier || "—"}
                        {lead.price ? ` · ${formatInr(lead.price)}` : ""}
                        {lead.second_copy ? " (+2nd copy)" : ""}
                      </td>
                      <td style={{ padding: "9px 10px", color: "var(--soft)" }}>
                        {lead.couple_names || "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
