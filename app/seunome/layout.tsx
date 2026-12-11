
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "O Poder do Seu Nome: descubra seu significado numerológico",
  description:
    "Descubra o que seu nome revela sobre sua personalidade, talentos e desafios pela Numerologia Latina. Faça sua análise gratuita com Oscar Ahumada, o Numerólogo das Estrelas, e conheça o Mapa Numerológico Pessoal Completo.",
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