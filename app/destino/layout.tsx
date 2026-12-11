
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Número do Destino: descubra seu caminho pela Numerologia",
  description:
    "Descubra o significado do seu Número do Destino pela Numerologia Latina. Faça uma análise gratuita com Oscar Ahumada, o Numerólogo das Estrelas, e conheça o Mapa Numerológico Pessoal Completo.",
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
