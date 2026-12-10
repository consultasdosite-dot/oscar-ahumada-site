"use client";

import { useState } from "react";
import Image from "next/image";

const textos: Record<number, string> = {
  1: "Se você possui o Destino 1, mas ainda não desenvolveu sua independência, é possível que tenha passado boa parte da vida dependendo das decisões, opiniões ou aprovação de outras pessoas. Para transformar essa realidade, comece assumindo pequenas responsabilidades que antes delegava. Tome decisões simples sem pedir autorização, estabeleça metas pessoais, organize sua vida financeira e aprenda a resolver problemas por iniciativa própria. Evite justificar constantemente suas escolhas ou desistir de seus objetivos por medo de críticas. Desenvolva uma habilidade que fortaleça sua autonomia e comprometa-se a concluir aquilo que começar. Não confunda independência com isolamento: você pode receber apoio sem entregar o controle da sua vida. Seu Destino 1 começa a se desbloquear quando você deixa de perguntar aos outros o que deve fazer e passa a confiar na própria capacidade de escolher, agir e assumir as consequências de suas decisões.",
  2: "Se você possui o Destino 2, mas ainda não desenvolveu sua capacidade de cooperação, equilíbrio emocional e confiança nos relacionamentos, é possível que tenha passado boa parte da vida evitando conflitos, guardando sentimentos e colocando as necessidades dos outros acima das suas. Para desbloquear seu destino, comece aprendendo a expressar suas opiniões sem medo de desagradar, tome decisões sem depender constantemente da aprovação alheia e estabeleça limites claros nas relações pessoais e profissionais. Evite alimentar ressentimentos, aceitar situações injustas para manter a paz ou confundir sensibilidade com fraqueza. Desenvolva a paciência, pratique o diálogo e aprenda a trabalhar em parceria sem abrir mão da sua individualidade. Não espere que as pessoas adivinhem o que você sente ou precisa. Seu Destino 2 começa a se desbloquear quando você compreende que a verdadeira harmonia não está em agradar a todos, mas em construir relacionamentos equilibrados, respeitando seus sentimentos e reconhecendo seu próprio valor.",
  3: "Se você possui o Destino 3, mas ainda não desenvolveu sua capacidade de comunicação, criatividade e expressão pessoal, é possível que tenha passado boa parte da vida reprimindo suas ideias, escondendo seus sentimentos ou deixando oportunidades passarem por medo de críticas e julgamentos. Para desbloquear seu destino, comece expressando suas opiniões com mais confiança, participe de conversas, compartilhe seus conhecimentos e desenvolva atividades que estimulem sua criatividade. Evite guardar emoções, desvalorizar seus talentos ou começar muitos projetos sem concluir nenhum. Aprenda a organizar suas ideias, estabelecer prioridades e transformar sua imaginação em realizações concretas. Não utilize o humor para esconder suas dificuldades nem permita que a insegurança silencie aquilo que você tem de melhor. Seu Destino 3 começa a se desbloquear quando você vence o medo de se expressar, reconhece o valor das suas ideias e transforma sua criatividade em ações capazes de trazer alegria, reconhecimento e realização pessoal.",
  4: "Se você possui o Destino 4, mas ainda não desenvolveu sua capacidade de organização, disciplina e perseverança, é possível que tenha passado boa parte da vida enfrentando dificuldades para manter a estabilidade, concluir projetos ou assumir compromissos de longo prazo. Para desbloquear seu destino, comece organizando sua rotina, estabelecendo horários, planejando suas finanças e criando metas realistas que possam ser cumpridas gradualmente. Evite adiar responsabilidades, abandonar projetos diante dos primeiros obstáculos ou procurar resultados imediatos sem construir uma base sólida. Aprenda a valorizar o trabalho constante, desenvolver habilidades práticas e cumprir aquilo que promete, principalmente a si mesmo. Entretanto, cuidado para não transformar disciplina em rigidez, excesso de trabalho ou necessidade de controlar tudo. Seu Destino 4 começa a se desbloquear quando você substitui a desorganização pela disciplina, a insegurança pelo planejamento e compreende que a verdadeira estabilidade é construída diariamente, com responsabilidade, paciência e perseverança.",
  5: "Se você possui o Destino 5, mas ainda não desenvolveu sua capacidade de adaptação, comunicação e liberdade pessoal, é possível que tenha passado boa parte da vida preso a rotinas, inseguranças ou situações que limitam suas escolhas. Para desbloquear seu destino, comece vencendo o medo das mudanças, experimentando novas atividades, ampliando seus conhecimentos e desenvolvendo coragem para sair da zona de conforto. Evite depender excessivamente da segurança oferecida por outras pessoas, resistir a novas oportunidades ou permanecer em situações apenas por receio do desconhecido. Aprenda a tomar decisões com autonomia, desenvolver sua versatilidade e aproveitar experiências que proporcionem crescimento. Entretanto, cuidado para não confundir liberdade com impulsividade, abandonar compromissos ou mudar constantemente de direção sem concluir seus objetivos. Seu Destino 5 começa a se desbloquear quando você supera o medo de mudar, assume a responsabilidade pelas próprias escolhas e compreende que a verdadeira liberdade não significa fugir dos compromissos, mas conquistar autonomia para viver novas experiências com consciência e equilíbrio.",
  6: "Se você possui o Destino 6, mas ainda não desenvolveu sua capacidade de amar, cuidar, assumir responsabilidades e construir relacionamentos equilibrados, é possível que tenha passado boa parte da vida enfrentando conflitos familiares, dificuldades para demonstrar sentimentos ou resistência em assumir compromissos afetivos. Para desbloquear seu destino, comece fortalecendo os vínculos com as pessoas que ama, aprendendo a ouvir, demonstrar carinho e assumir sua parte nas responsabilidades familiares e pessoais. Evite fugir de compromissos, alimentar ressentimentos, fazer cobranças excessivas ou tentar controlar as escolhas dos outros. Desenvolva a compreensão, pratique o perdão e procure resolver conflitos por meio do diálogo, sem sacrificar sua individualidade. Aprenda também a cuidar de si, pois assumir responsabilidades não significa carregar os problemas de todos. Seu Destino 6 começa a se desbloquear quando você compreende que o verdadeiro amor exige equilíbrio entre dar e receber, transforma suas responsabilidades em atitudes conscientes e aprende a construir harmonia sem abrir mão da própria felicidade.",
  7: "Se você possui o Destino 7, mas ainda não desenvolveu sua capacidade de reflexão, autoconhecimento, espiritualidade e confiança na própria sabedoria, é possível que tenha passado boa parte da vida enfrentando dúvidas, inseguranças, desconfianças ou dificuldades para compreender seus verdadeiros sentimentos. Para desbloquear seu destino, comece reservando momentos de silêncio para refletir sobre suas escolhas, aprofundar seus conhecimentos e compreender melhor suas emoções. Desenvolva o hábito da leitura, do estudo e da observação, procurando respostas fundamentadas em vez de alimentar preocupações e pensamentos negativos. Evite o isolamento excessivo, a necessidade de encontrar explicações para tudo e a tendência de desconfiar das intenções das pessoas. Aprenda a expressar seus sentimentos, compartilhar seus conhecimentos e aceitar que nem todas as situações estarão sob seu controle. Não permita que o perfeccionismo ou o medo de errar impeçam suas realizações. Seu Destino 7 começa a se desbloquear quando você transforma suas dúvidas em conhecimento, aprende a confiar em suas capacidades e compreende que a verdadeira sabedoria não está apenas em buscar respostas, mas em utilizar aquilo que aprende para construir uma vida mais consciente, equilibrada e realizada.",
  8: "Se você possui o Destino 8, mas ainda não desenvolveu sua capacidade de liderança, administração financeira e realização material, é possível que tenha passado boa parte da vida enfrentando dificuldades para conquistar estabilidade, reconhecer seu próprio valor ou assumir o controle das suas decisões profissionais e financeiras. Para desbloquear seu destino, comece organizando suas finanças, estabelecendo metas concretas e desenvolvendo habilidades de gestão, negociação e liderança. Evite depender financeiramente de outras pessoas, desvalorizar seu trabalho, fugir de responsabilidades ou permitir que o medo do fracasso impeça seu crescimento. Aprenda a cobrar adequadamente pelos seus serviços, administrar recursos com disciplina e identificar oportunidades que possam proporcionar independência e segurança material. Entretanto, cuidado para não confundir prosperidade com ambição descontrolada, autoritarismo ou necessidade de demonstrar poder. Seu Destino 8 começa a se desbloquear quando você reconhece seu potencial de realização, assume o comando da sua vida financeira e profissional e compreende que a verdadeira prosperidade é construída com planejamento, determinação, ética e equilíbrio entre conquistas materiais e valores pessoais.",
  9: "Se você possui o Destino 9, mas ainda não desenvolveu sua capacidade de compreensão, generosidade, desapego e sabedoria emocional, é possível que tenha passado boa parte da vida acumulando mágoas, enfrentando dificuldades para perdoar ou permanecendo preso a situações que já não contribuem para seu crescimento. Para desbloquear seu destino, comece resolvendo pendências emocionais, encerrando ciclos desgastados e aprendendo a transformar experiências dolorosas em conhecimento. Evite alimentar ressentimentos, insistir em relacionamentos por culpa ou assumir os problemas de outras pessoas como se fossem seus. Desenvolva a empatia, pratique a solidariedade e utilize suas experiências para orientar e ajudar quem realmente precisa, sem esperar reconhecimento ou gratidão em troca. Aprenda a perdoar sem necessariamente retomar relações prejudiciais e compreenda que desapegar não significa abandonar pessoas, mas reconhecer quando determinadas situações precisam chegar ao fim. Seu Destino 9 começa a se desbloquear quando você deixa de viver condicionado pelo passado, transforma suas experiências em sabedoria e compreende que sua maior realização está em evoluir, contribuir para o bem das pessoas e construir uma vida com propósito, generosidade e equilíbrio emocional.",
  11: "Se você possui o Destino Mestre 11, mas ainda não desenvolveu sua capacidade de intuição, inspiração, sensibilidade e liderança espiritual, é possível que tenha passado boa parte da vida enfrentando inseguranças, conflitos emocionais, medo de julgamentos ou dificuldades para reconhecer seu verdadeiro potencial. Para desbloquear seu destino, comece fortalecendo sua autoconfiança, aprendendo a reconhecer suas percepções e desenvolvendo o autoconhecimento por meio da reflexão, dos estudos e de práticas que proporcionem equilíbrio emocional. Evite absorver os problemas das outras pessoas, alimentar preocupações excessivas ou abandonar suas ideias por medo de não ser compreendido. Aprenda a transformar sua sensibilidade em compreensão, sua intuição em decisões conscientes e sua inspiração em atitudes concretas. Desenvolva sua capacidade de comunicação, compartilhe seus conhecimentos e procure utilizar seus talentos para orientar, motivar e contribuir positivamente para a vida das pessoas, sem assumir responsabilidades que não lhe pertencem. Seu Destino Mestre 11 começa a se desbloquear quando você deixa de duvidar constantemente das próprias capacidades, encontra equilíbrio entre razão e intuição e compreende que sua maior realização está em transformar sua sensibilidade e inspiração em ações capazes de iluminar seu próprio caminho e contribuir para o crescimento das pessoas.",
  22: "Se você possui o Destino Mestre 22, mas ainda não desenvolveu sua capacidade de planejamento, liderança, organização e realização de grandes projetos, é possível que tenha passado boa parte da vida enfrentando inseguranças, dificuldades para transformar ideias em resultados ou medo de assumir responsabilidades importantes. Para desbloquear seu destino, comece estabelecendo objetivos concretos, organizando suas prioridades e desenvolvendo a disciplina necessária para transformar seus sonhos em realizações. Evite desperdiçar seus talentos com projetos sem continuidade, assumir responsabilidades excessivas ou abandonar grandes oportunidades por acreditar que não está preparado. Aprenda a trabalhar em equipe, delegar tarefas, administrar recursos e construir parcerias com pessoas que compartilhem seus objetivos. Desenvolva uma visão de longo prazo, mas não permita que o perfeccionismo ou a necessidade de controlar tudo impeçam seu progresso. Lembre-se de que grandes realizações começam com pequenas atitudes executadas diariamente. Seu Destino Mestre 22 começa a se desbloquear quando você deixa de apenas imaginar aquilo que deseja construir, assume a responsabilidade pelo próprio potencial e transforma suas ideias em projetos concretos, capazes de proporcionar estabilidade, prosperidade e benefícios duradouros para sua vida e para outras pessoas.",
};

const pagamentoMapa = "https://pay.infinitepay.io/oscar_jose_ahumada_/Ri1B-YXW5iVOpt7-800,00";

function calcularDestino(data: string): number | null {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(data);
  if (!partes) return null;
  const ano = Number(partes[1]);
  const mes = Number(partes[2]);
  const dia = Number(partes[3]);
  if (ano < 1900 || ano > new Date().getFullYear()) return null;
  const validacao = new Date(Date.UTC(ano, mes - 1, dia));
  if (validacao.getUTCFullYear() !== ano || validacao.getUTCMonth() !== mes - 1 || validacao.getUTCDate() !== dia) return null;
  if (validacao.getTime() > Date.now()) return null;
  let soma = data.replace(/\D/g, "").split("").reduce((total, digito) => total + Number(digito), 0);
  while (soma > 9 && soma !== 11 && soma !== 22) {
    soma = String(soma).split("").reduce((total, digito) => total + Number(digito), 0);
  }
  return soma;
}

export default function DestinoPage() {
  const [data, setData] = useState("");
  const [numero, setNumero] = useState<number | null>(null);
  const [erro, setErro] = useState("");

  function consultar(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const resultado = calcularDestino(data);
    if (resultado === null) {
      setNumero(null);
      setErro("Informe uma data de nascimento válida.");
      return;
    }
    setErro("");
    setNumero(resultado);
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
          </div>
          <div className="px-5 py-8 sm:px-10 sm:py-10">
            <section className="rounded-2xl bg-[#0B192B] px-5 py-8 text-center text-white sm:px-8 sm:py-10">
              <h1 className="font-serif text-3xl font-semibold uppercase leading-tight text-[#D6AE51] sm:text-4xl">DESCUBRA COMO DESBLOQUEAR SEU DESTINO</h1>
              <p className="mt-5 text-base leading-7 text-white/90">Sua data de nascimento revela, segundo a Numerologia Latina, características e desafios do seu caminho. Descubra o que você pode desenvolver para avançar com mais confiança.</p>
              <form onSubmit={consultar} className="mt-8">
                <label htmlFor="nascimento" className="mb-2 block text-left text-sm font-medium">Qual é sua data de nascimento?</label>
                <input id="nascimento" type="date" value={data} onChange={(event) => { setData(event.target.value); setNumero(null); setErro(""); }} required className="w-full rounded-xl border border-[#d8d0c3] bg-white px-4 py-4 text-base text-[#302b27] outline-none focus:border-[#D6AE51]" />
                {erro && <p role="alert" className="mt-3 text-left text-sm text-red-200">{erro}</p>}
                <button type="submit" className="mt-5 w-full rounded-xl bg-[#D6AE51] px-5 py-4 font-bold text-[#0B192B] transition hover:bg-[#e7c878]">DESBLOQUEAR MEU DESTINO</button>
              </form>
            </section>
            {numero !== null && (
              <article aria-live="polite" className="mt-8">
                <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-[#a17d42]">Seu diagnóstico numerológico</p>
                <h2 className="mt-3 text-center font-serif text-3xl text-[#302b27]">DESTINO {numero}</h2>
                <h3 className="mt-3 text-center font-serif text-xl text-[#a17d42]">Como desbloquear seu caminho</h3>
                <p className="mt-6 text-base leading-8 text-[#403a34]">{textos[numero]}</p>
                <section className="mt-8 rounded-2xl border border-[#cdaa57] bg-[#211b2f] p-6 text-center text-white">
                  <h3 className="font-serif text-2xl font-semibold text-[#e7c878]">VOCÊ DESCOBRIU APENAS UMA PARTE DE QUEM REALMENTE É!</h3>
                  <p className="mt-4 leading-7">O que você acabou de descobrir pode explicar algumas características da sua personalidade, mas existe muito mais sobre você que merece ser compreendido.</p>
                  <p className="mt-4 leading-7">Por que determinados problemas se repetem em sua vida? Por que algumas decisões parecem tão difíceis? Quais talentos você ainda não desenvolveu?</p>
                  <p className="mt-4 leading-7">Seu nome completo, sua data de nascimento e seus ciclos numerológicos oferecem novas perspectivas sobre seus comportamentos, relacionamentos, desafios e possibilidades de realização.</p>
                  <p className="mt-4 font-semibold leading-7 text-[#e7c878]">Não se contente em conhecer apenas um número quando você pode compreender seu Mapa Numerológico completo.</p>
                  <p className="mt-4 leading-7">Descubra seus talentos, reconheça seus bloqueios e receba orientações personalizadas para construir uma vida com mais consciência e propósito.</p>
                  <h4 className="mt-6 font-serif text-xl font-semibold text-[#e7c878]">MAPA NUMEROLÓGICO PESSOAL COMPLETO + PREVISÕES DE 2027</h4>
                  <p className="mt-3 leading-7">Diagnóstico personalizado em texto, entregue em PDF, com previsões numerológicas para 2027 e dicas para cada mês.</p>
                  <p className="mt-5 text-4xl font-bold text-[#e7c878]">R$ 800,00</p>
                  <p className="mt-2 text-sm">Ou até 10 vezes de R$ 80,00, conforme condições do checkout.</p>
                  <a href={pagamentoMapa} target="_blank" rel="noopener noreferrer" className="mt-6 block rounded-xl bg-[#d6ae51] px-5 py-4 font-bold text-[#211b2f]">QUERO MEU MAPA NUMEROLÓGICO COMPLETO</a>
                  <p className="mt-3 text-xs text-white/70">Pagamento pelo link InfinitePay. Confira as condições de parcelamento no checkout.</p>
                  <div className="mt-5 rounded-xl border border-[#a88c53] bg-[#0B192B] p-4">
                    <p className="font-semibold text-[#e7c878]">Pagamento via Pix: R$ 800,00</p>
                    <p className="mt-2 text-sm">Chave Pix (CPF): <span className="select-all font-semibold">08677876863</span></p>
                    <button type="button" onClick={() => navigator.clipboard?.writeText("08677876863")} className="mt-3 rounded-lg border border-[#d6ae51] px-4 py-2 text-sm font-semibold text-[#e7c878]">COPIAR CHAVE PIX</button>
                  </div>
                </section>
                <p className="mt-6 text-center text-xs leading-5 text-[#82786d]">Interpretação simbólica voltada ao autoconhecimento; não representa uma previsão determinística.</p>
              </article>
            )}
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
