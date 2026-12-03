import { notFound } from "next/navigation";
import { themes } from "@/data/site-data";
import { ThemePreviewClient } from "./ThemePreviewClient";

export function generateStaticParams() {
  return themes.map((t) => ({ id: t.id }));
}

export default async function ThemePreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const theme = themes.find((t) => t.id === id);
  if (!theme) notFound();
  return <ThemePreviewClient theme={theme} />;
}
