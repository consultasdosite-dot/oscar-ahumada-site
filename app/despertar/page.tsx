"use client";

import { useState } from "react";
import Image from "next/image";

const diagnosticos: Record<number, { bloqueio: string; alerta: string; acao: string }> = {
  1: { bloqueio: "ONIPOTÊNCIA", alerta: "Você pode estar tentando resolver tudo sozinho, resistindo a conselhos ou acreditando que precisa controlar todas as situações. Isso pode gerar conflitos e afastar pessoas importantes.", acao: "Compartilhe responsabilidades, ouça opiniões diferentes e aceite ajuda quando necessário. Sua liderança se fortalece quando você troca a necessidade de controlar pela capacidade de cooperar." },
  2: { bloqueio: "PASSIVIDADE", alerta: "O receio de desagradar pode fazer você silenciar suas opiniões, adiar decisões e colocar as necessidades dos outros acima das suas.", acao: "Pratique dizer não com respeito, expresse o que sente e tome pequenas decisões por conta própria. A harmonia verdadeira também exige que você se valorize." },
  3: { bloqueio: "DISPERSÃO", alerta: "Muitas ideias e entusiasmo podem estar se transformando em projetos inacabados. A falta de foco pode impedir que seus talentos produzam resultados.", acao: "Escolha uma prioridade, estabeleça um prazo e conclua o que começou. Use sua criatividade com disciplina e expresse seus sentimentos com autenticidade." },
  4: { bloqueio: "RIGIDEZ", alerta: "A necessidade de segurança e controle pode fazer você resistir a mudanças, cobrar demais de si e perder oportunidades.", acao: "Organize seus planos, mas deixe espaço para imprevistos. Experimente novas soluções, aceite opiniões diferentes e reserve tempo para descansar." },
  5: { bloqueio: "INSTABILIDADE", alerta: "A busca constante por novidades pode levar a decisões impulsivas, mudanças frequentes e dificuldade para manter compromissos.", acao: "Defina objetivos claros e avalie as consequências antes de agir. Aprenda a concluir etapas e a conciliar liberdade com responsabilidade." },
  6: { bloqueio: "PERFECCIONISMO", alerta: "Querer que tudo e todos correspondam às suas expectativas pode gerar cobranças, frustrações e sobrecarga emocional.", acao: "Aceite que as pessoas têm seu próprio ritmo. Compartilhe tarefas, estabeleça limites e cuide de si com a mesma atenção que oferece aos outros." },
  7: { bloqueio: "ISOLAMENTO", alerta: "O excesso de análise e desconfiança pode fazer você guardar sentimentos, afastar pessoas e adiar decisões importantes.", acao: "Compartilhe o que sente, cultive vínculos de confiança e transforme conhecimento em ação. Você não precisa ter todas as respostas para avançar." },
  8: { bloqueio: "MATERIALISMO", alerta: "Quando dinheiro, resultados e reconhecimento se tornam as únicas medidas de sucesso, você pode negligenciar relacionamentos e seu bem-estar.", acao: "Organize suas metas financeiras, mas valorize também o descanso, a ética e os afetos. Prosperidade ganha sentido quando acompanha uma vida equilibrada." },
  9: { bloqueio: "DOAÇÃO EXCESSIVA", alerta: "A vontade de ajudar pode levar você a assumir problemas alheios, esquecer suas necessidades e permanecer em situações desgastantes.", acao: "Aprenda a estabelecer limites e a ajudar sem se sacrificar. Pratique o desapego e reconheça que cuidar de si não diminui sua generosidade." },
  11: { bloqueio: "ALTOS E BAIXOS", alerta: "A intensidade emocional e as oscilações de confiança podem fazer você alternar entusiasmo e insegurança, dificultando a continuidade dos seus projetos.", acao: "Crie uma rotina de equilíbrio, registre suas ideias e transforme inspiração em pequenas ações consistentes. Escute sua intuição sem abandonar o discernimento." },
  22: { bloqueio: "AUTOEXIGÊNCIA", alerta: "Cobrar resultados extraordinários de si mesmo e assumir responsabilidades demais pode gerar desgaste, frustração e paralisia diante de grandes projetos.", acao: "Divida objetivos em etapas, delegue responsabilidades e reconheça cada conquista. Grandes realizações exigem constância, colaboração e respeito aos seus limites." }
};

const alfabeto: Record<string, number> = {
  A: 1, B: 2, C: 3, D: 4, E: 5, F: 6, G: 7, H: 8, I: 9,
  J: 1, K: 2, L: 3, M: 4, N: 5, O: 7, P: 8, Q: 9,
  R: 1, S: 2, T: 3, U: 4, V: 5, W: 6, X: 7, Y: 8, Z: 9,
};

function calcularNumero(nome: string): number | null {
  const primeiroNome = nome.trim().split(/\s+/)[0] || "";
  const letras = primeiroNome.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();
  if (!/^[A-Z]+$/.test(letras)) return null;
  let soma = 0;
  for (const letra of letras) soma += alfabeto[letra] ?? 0;
  while (soma > 9 && soma !== 11 && soma !== 22) {
    soma = String(soma).split("").reduce((total, digito) => total + Number(digito), 0);
  }
  return soma;
}

const pagamentoMapa = "https://pay.infinitepay.io/oscar_jose_ahumada_/Ri1B-YXW5iVOpt7-800,00";

export default function DespertarPage() {
  const [nome, setNome] = useState("");
  const [nomeConfirmado, setNomeConfirmado] = useState("");
  const [erro, setErro] = useState("");
  const [interesse, setInteresse] = useState<"consulta" | "mentoria" | "aula" | "">("");
  const numero = nomeConfirmado ? calcularNumero(nomeConfirmado) : null;
  const diagnostico = numero !== null ? diagnosticos[numero] : null;
  const primeiroNome = nomeConfirmado.trim().split(/\s+/)[0] || "";
  const nomeExibicao = primeiroNome ? primeiroNome.charAt(0).toUpperCase() + primeiroNome.slice(1).toLowerCase() : "";

  function iniciar() {
    const valor = nome.trim();
    if (!calcularNumero(valor)) {
      setErro("Digite seu primeiro nome utilizando apenas letras.");
      return;
    }
    setErro("");
    setNomeConfirmado(valor);
    setInteresse("");
  }

  function reiniciar() {
    setNome("");
    setNomeConfirmado("");
    setErro("");
    setInteresse("");
  }

  function compartilhar() {
    const mensagem = "Descubra o que pode estar bloqueando o poder do seu nome com Oscar Ahumada: https://www.oscarahumada.com.br/despertar";
    window.open(`https://wa.me/?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="min-h-screen bg-[#f8f5ef] px-4 py-8 text-[#302b27] sm:py-12">
      <div className="mx-auto w-full max-w-xl">
        <div className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-black/5">
          <div className="bg-[#0B192B] px-6 pb-7 pt-8 text-center">
            <div className="relative mx-auto h-44 w-44 overflow-hidden rounded-full border-4 border-[#D6AE51] shadow-lg sm:h-52 sm:w-52">
              <Image src="/images/oscar-seunome-circular.jpg" alt="Oscar Ahumada — Numerólogo das Estrelas" fill priority sizes="208px" className="object-cover" />
            </div>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#D6AE51]">Oscar Ahumada · Numerólogo das Estrelas</p>
            <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">DESPERTE O PODER QUE SEU NOME TEM</h1>
          </div>
          <div className="px-5 py-8 sm:px-10 sm:py-10">
            {!nomeConfirmado ? (
              <form onSubmit={(event) => { event.preventDefault(); iniciar(); }}>
                <label htmlFor="nome" className="mb-2 block text-sm font-semibold">Qual é o seu primeiro nome?</label>
                <input id="nome" type="text" value={nome} onChange={(event) => setNome(event.target.value)} placeholder="Digite seu primeiro nome" autoComplete="given-name" maxLength={60} className="w-full rounded-xl border border-[#d8d0c3] bg-white px-4 py-4 text-base outline-none focus:border-[#D6AE51] focus:ring-2 focus:ring-[#D6AE51]/20" />
                {erro && <p role="alert" className="mt-2 text-sm text-red-700">{erro}</p>}
                <button type="submit" className="mt-5 w-full rounded-xl bg-[#D6AE51] px-5 py-4 font-bold text-[#0B192B] hover:bg-[#e7c878]">DESCOBRIR O QUE BLOQUEIA MEU NOME</button>
              </form>
            ) : diagnostico ? (
              <article>
                <div className="text-center">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a17d42]">Seu diagnóstico numerológico</p>
                  <h2 className="mt-3 break-words font-serif text-3xl">{nomeExibicao}</h2>
                  <p className="mt-2 text-base">Seu primeiro nome é regido pelo <strong>número {numero}</strong>.</p>
                </div>
                <section className="mt-7 rounded-2xl border border-[#cdaa57] bg-[#0B192B] p-6 text-white sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#e7c878]">O que pode estar bloqueando sua vida?</p>
                  <h3 className="mt-3 font-serif text-3xl font-semibold text-[#e7c878]">{diagnostico.bloqueio}</h3>
                  <p className="mt-5 leading-8">{diagnostico.alerta}</p>
                  <h4 className="mt-6 font-bold uppercase tracking-wide text-[#e7c878]">Como começar a desbloquear</h4>
                  <p className="mt-3 leading-8">{diagnostico.acao}</p>
                </section>
                <section className="mt-8 rounded-2xl border border-[#cdaa57] bg-[#f8f5ef] p-6 sm:p-8">
                  <h3 className="font-serif text-2xl font-semibold text-[#0B192B]">VOCÊ DESCOBRIU O QUE PODE ESTAR BLOQUEANDO SUA VIDA. MAS E O SEU DESTINO?</h3>
                  <p className="mt-4 leading-7">{nomeExibicao}, seu primeiro nome revela apenas uma parte do seu caminho. Descubra também o que sua data de nascimento pode indicar sobre os desafios do seu Destino e como começar a superá-los.</p>
                  <a href="/destino" className="mt-6 block rounded-xl bg-[#172b43] px-5 py-4 text-center font-bold text-white">QUERO DESBLOQUEAR MEU DESTINO</a>
                </section>
                <section className="mt-8 rounded-2xl border border-[#cdaa57] bg-[#0B192B] p-6 text-white sm:p-8">
                  <h3 className="font-serif text-2xl font-semibold text-[#e7c878]">VOCÊ DESCOBRIU APENAS UMA PARTE DE QUEM REALMENTE É!</h3>
                  <p className="mt-5 leading-8">{nomeExibicao}, conhecer o bloqueio associado ao seu primeiro nome é apenas o começo. Por que certos problemas se repetem? Quais talentos você ainda não desenvolveu? O que pode ajudar você a fazer escolhas mais conscientes?</p>
                  <p className="mt-4 leading-8">Seu nome completo, sua data de nascimento e seus ciclos numerológicos permitem aprofundar essa reflexão. O Mapa Numerológico Pessoal Completo de Oscar Ahumada oferece uma leitura personalizada dos seus potenciais, desafios e caminhos de desenvolvimento.</p>
                  <p className="mt-4 font-semibold leading-8 text-[#e7c878]">Não se contente em conhecer apenas um número. Dê o próximo passo no seu autoconhecimento.</p>
                </section>
{numero !== null && (
                  <section className="mt-8 rounded-2xl border border-[#cdaa57] bg-[#211b2f] p-5 text-center text-white">
                    <p className="text-sm font-bold uppercase tracking-wider text-[#e7c878]">Jornada concluída — Oferta especial</p>
                    <h3 className="mt-3 font-serif text-2xl">Mapa Numerológico Pessoal Completo + Previsões de 2027</h3>
                    <p className="mt-3 leading-7">Em texto, entregue em PDF, com previsões numerológicas de 2027 e dicas para cada mês.</p>
                    <p className="mt-4 text-4xl font-bold text-[#e7c878]">R$ 800,00</p>
                    <p className="mt-2 text-sm">Ou até 10 vezes de R$ 80,00, conforme condições do checkout.</p>
                    <a href={pagamentoMapa} target="_blank" rel="noopener noreferrer" className="mt-6 block rounded-xl bg-[#d6ae51] px-5 py-4 font-bold text-[#211b2f]">
                      QUERO MEU MAPA NUMEROLÓGICO COMPLETO
                    </a>
                    <p className="mt-3 text-xs text-white/70">Pagamento pelo link InfinitePay. Confira as condições de parcelamento no checkout.</p>
                    <div className="mt-5 rounded-xl border border-[#a88c53] bg-[#0B192B] p-4">
                      <p className="font-semibold text-[#e7c878]">Pagamento via Pix: R$ 800,00</p>
                      <p className="mt-2 text-sm">Chave Pix (CPF): <span className="select-all font-semibold">08677876863</span></p>
                      <button type="button" onClick={() => navigator.clipboard?.writeText("08677876863")} className="mt-3 rounded-lg border border-[#d6ae51] px-4 py-2 text-sm font-semibold text-[#e7c878]">COPIAR CHAVE PIX</button>
                    </div>
                  </section>
                )}

                {numero !== null && (
                  <section className="mt-5 rounded-2xl border-2 border-[#cdaa57] bg-[#0B192B] p-5 text-white shadow-xl sm:p-6">
                      <h3 className="font-serif text-2xl font-semibold text-[#e7c878]">OUTRAS FORMAS DE APROFUNDAR SEU AUTOCONHECIMENTO</h3>
                      <div className="mt-5 space-y-3 text-base leading-7">
                        <button type="button" onClick={() => setInteresse("consulta")} className={`w-full rounded-xl border p-4 text-left ${interesse === "consulta" ? "border-[#e7c878] bg-[#29445d]" : "border-[#a88c53] bg-[#162d45] hover:border-[#e7c878]"}`}>
                          <strong>Consulta Aberta — 20 minutos — R$ 170,00</strong><br />Orientação personalizada para dúvidas específicas, com perguntas enviadas antecipadamente.
                        </button>
                        <button type="button" onClick={() => setInteresse("mentoria")} className={`w-full rounded-xl border p-4 text-left ${interesse === "mentoria" ? "border-[#e7c878] bg-[#29445d]" : "border-[#a88c53] bg-[#162d45] hover:border-[#e7c878]"}`}>
                          <strong>Mentoria — R$ 395,00</strong><br />Acompanhamento para compreender padrões, desenvolver talentos e orientar mudanças.
                        </button>
                        <button type="button" onClick={() => setInteresse("aula")} className={`w-full rounded-xl border p-4 text-left ${interesse === "aula" ? "border-[#e7c878] bg-[#29445d]" : "border-[#a88c53] bg-[#162d45] hover:border-[#e7c878]"}`}>
                          <strong>Aula de Numerologia — R$ 80,00</strong><br />Conheça os fundamentos e aprenda a interpretar os números.
                        </button>
                      </div>
                      {interesse && (
                        <a
                          href={`https://wa.me/5531972159908?text=${encodeURIComponent(
                            `Olá, Oscar! Concluí a jornada DESPERTAR e gostaria de pagar via Pix pela ${
                              interesse === "consulta" ? "Consulta Aberta de 20 minutos (R$ 170,00)" :
                              interesse === "mentoria" ? "Mentoria (R$ 395,00)" :
                              "Aula de Numerologia (R$ 80,00)"
                            }. Pode me enviar as instruções de pagamento?`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-5 block rounded-xl bg-[#d6ae51] px-5 py-4 text-center text-base font-bold text-[#0B192B] transition hover:bg-[#e7c878]"
                        >
                          SOLICITAR PAGAMENTO VIA PIX
                        </a>
                      )}
                    </section>
                )}

                
                <div className="mt-9 text-center">
                  <h3 className="font-serif text-2xl">Compartilhe esta descoberta</h3>
                  <p className="mt-4 leading-7">Convide outras pessoas para descobrir o poder de seus nomes.</p>
                  <button type="button" onClick={compartilhar} className="mt-5 w-full rounded-xl border border-[#b28a50] px-5 py-4 font-semibold text-[#80602e] hover:bg-[#f8f5ef]">COMPARTILHAR NO WHATSAPP</button>
                </div>
                <button type="button" onClick={reiniciar} className="mt-6 w-full py-3 text-sm text-[#746b61] underline underline-offset-4">Consultar outro nome</button>
              </article>
            ) : null}
          </div>
        </div>
        <div className="mt-7 text-center">
          <p className="font-serif text-xl text-[#a17d42]">Oscar Ahumada</p>
          <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#746b61]">Numerólogo das Estrelas</p>
        </div>
      </div>
    </main>
  );
}
