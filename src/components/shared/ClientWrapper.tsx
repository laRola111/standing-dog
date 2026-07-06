"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";

const ScrollProgress = dynamic(
  () => import("@/components/shared/ScrollProgress"),
  { ssr: false }
);
const SmoothScroll = dynamic(
  () => import("@/components/shared/SmoothScroll"),
  { ssr: false }
);
const WhatsAppButton = dynamic(
  () => import("@/components/shared/WhatsAppButton"),
  { ssr: false }
);

interface ClientWrapperProps {
  children: ReactNode;
}

/**
 * ClientWrapper — encapsula todos los componentes que requieren client-side rendering.
 * Permite que las páginas (page.tsx) sean Server Components con generateMetadata().
 */
export default function ClientWrapper({ children }: ClientWrapperProps) {
  return (
    <SmoothScroll>
      <ScrollProgress />
      {children}
      <WhatsAppButton />
    </SmoothScroll>
  );
}
