"use client";

import { useEffect, useState } from "react";
import { themes as staticThemes, type ThemeItem } from "@/data/site-data";
import {
  fetchCustomInvitations,
  mergeWithStaticThemes,
  subscribeDataUpdates,
} from "./anotype-backend";

export function useAllInvitations() {
  const [items, setItems] = useState<ThemeItem[]>(staticThemes);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const load = async () => {
      const custom = await fetchCustomInvitations();
      if (!active) return;
      setItems(mergeWithStaticThemes(custom));
      setLoading(false);
    };

    load();
    const unsub = subscribeDataUpdates(load);

    return () => {
      active = false;
      unsub();
    };
  }, []);

  return { themes: items, loading };
}

export function getPreviewHref(theme: ThemeItem): string {
  if (theme.isCustomCreated) {
    return `/preview/?id=${encodeURIComponent(theme.id)}`;
  }
  return `/preview/theme/${theme.id}`;
}
