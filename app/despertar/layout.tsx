
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Despertar: descubra os bloqueios do seu nome",
  description:
    "Descubra o que pode estar bloqueando sua vida por meio da Numerologia Latina. Faça seu diagnóstico gratuito com Oscar Ahumada, o Numerólogo das Estrelas, e conheça o Mapa Numerológico Pessoal Completo.",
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