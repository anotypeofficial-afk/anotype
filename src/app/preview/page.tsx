"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { themes as staticThemes, type ThemeItem } from "@/data/site-data";
import { findInvitationById, subscribeDataUpdates } from "@/lib/anotype-backend";
import { ThemePreviewClient } from "./theme/[id]/ThemePreviewClient";

export default function DynamicPreviewPage() {
  const [theme, setTheme] = useState<ThemeItem | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams(window.location.search);
    const id = params.get("id") || staticThemes[0].id;

    const load = async () => {
      const found = await findInvitationById(id);
      if (!active) return;
      setTheme(found || staticThemes[0]);
      setReady(true);
    };

    load();
    const unsub = subscribeDataUpdates(load);
    return () => {
      active = false;
      unsub();
    };
  }, []);

  if (!ready || !theme) {
    return (
      <div
        style={{
          minHeight: "100dvh",
          display: "grid",
          placeItems: "center",
          background: "#f6f5f2",
          color: "#0f2038",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ textAlign: "center", padding: "24px" }}>
          <p style={{ margin: "0 0 12px", fontWeight: 700 }}>Loading invitation preview…</p>
          <Link href="/wedding-invitation-templates" style={{ color: "#0f2038", textDecoration: "underline" }}>
            Browse templates
          </Link>
        </div>
      </div>
    );
  }

  return <ThemePreviewClient theme={theme} />;
}
