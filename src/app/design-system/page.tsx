import { notFound } from "next/navigation";
import { noIndex } from "@/lib/seo";

export const metadata = { title: "Website design system", robots: noIndex };

export default async function DesignSystemPage() {
  if (process.env.NODE_ENV !== "development") notFound();

  const { DesignSystemShowcase } = await import("./showcase");
  return <DesignSystemShowcase />;
}
