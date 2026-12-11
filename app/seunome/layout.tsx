
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: "/seunome",
  },
};

export default function SeuNomeLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <>{children}</>;
}
