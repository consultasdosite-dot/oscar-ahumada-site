
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: "/destino",
  },
};

export default function DestinoLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}