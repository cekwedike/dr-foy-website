import type { Metadata } from "next";
import { createPageMetadata } from "@/app/lib/site-metadata";

export const metadata: Metadata = createPageMetadata("book");

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return children;
}
