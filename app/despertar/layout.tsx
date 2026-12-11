
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: "/despertar",
  },
};

export default function DespertarLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
