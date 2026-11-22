"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

type Diagnostico = {
  titulo: string;
  introducao: string[];
  aprofundamento: string[];
  evolucao: string[];
};

const diagnosticos: Record<number, Diagnostico> = {
  1: {
    titulo: "O poder da individualidade",
    introducao: [
      "Existe em você uma força que deseja construir o próprio caminho.",
      "Sua iniciativa pode abrir portas que outras pessoas não teriam coragem de atravessar.",
      "Entretanto, a independência excessiva pode transformar-se em isolamento.",
      "Nem sempre aceitar ajuda significa perder sua autoridade.",
      "Seu aprendizado é liderar a própria vida sem precisar controlar tudo.",
    ],
    aprofundamento: [
      "Quantas vezes você acreditou que precisava resolver tudo sem ajuda?",
      "O número 1 representa iniciativa, autonomia e capacidade de começar. Mas sua força precisa caminhar ao lado da humildade.",
      "Na vida pessoal, reconheça suas capacidades sem transformar cada situação em uma competição.",
      "Na vida afetiva, aprenda a ouvir antes de decidir. A verdadeira liderança também sabe acolher.",
      "Na vida material, transforme suas ideias em projetos concretos. Sua iniciativa será mais produtiva quando acompanhada de planejamento.",
    ],
    evolucao: [
      "Você não precisa provar sua força a todo momento.",
      "Seu maior desbloqueio começa quando compreende que independência não significa solidão.",
      "Aprenda a decidir com confiança, compartilhar responsabilidades e reconhecer suas conquistas sem se comparar com outras pessoas.",
    ],
  },
  2: {
    titulo: "O poder da sensibilidade",
    introducao: [
      "Você percebe sentimentos que muitas pessoas não conseguem expressar.",
      "Sua sensibilidade favorece a compreensão e a aproximação entre as pessoas.",
      "Entretanto, o desejo de agradar pode fazer você esquecer suas próprias necessidades.",
      "Nem sempre preservar a paz significa permanecer em silêncio.",
      "Seu aprendizado é desenvolver harmonia sem abandonar sua identidade.",
    ],
    aprofundamento: [
      "Quantas vezes você disse sim quando desejava dizer não?",
      "O número 2 representa cooperação, diplomacia e sensibilidade. Seu desafio é não depender da aprovação alheia.",
      "Na vida pessoal, reconheça que seus sentimentos também merecem atenção.",
      "Na vida afetiva, procure reciprocidade e expresse suas necessidades com clareza.",
      "Na vida material, valorize sua capacidade de construir parcerias, mas não permita que outras pessoas decidam tudo por você.",
    ],
    evolucao: [
      "Sua sensibilidade não é fraqueza.",
      "O desbloqueio acontece quando você aprende a estabelecer limites sem culpa.",
      "Compartilhe a vida, desenvolva a confiança e lembre-se de que sua opinião possui valor.",
    ],
  },
  3: {
    titulo: "O poder da expressão",
    introducao: [
      "Existe em você uma capacidade especial de comunicar sentimentos e ideias.",
      "Sua criatividade pode transformar situações comuns em novas possibilidades.",
      "Entretanto, a dispersão pode dificultar a conclusão dos seus projetos.",
      "Por trás da alegria, talvez existam emoções que você evita revelar.",
      "Seu aprendizado é transformar expressão em realização.",
    ],
    aprofundamento: [
      "Quantas ideias você deixou para depois?",
      "O número 3 representa comunicação, criatividade e entusiasmo. Sua evolução depende de dar continuidade ao que começa.",
      "Na vida pessoal, permita-se expressar sentimentos verdadeiros.",
      "Na vida afetiva, procure profundidade além das conversas agradáveis.",
      "Na vida material, utilize sua comunicação para desenvolver oportunidades e estabeleça prioridades.",
    ],
    evolucao: [
      "Sua criatividade merece direção.",
      "O desbloqueio acontece quando você deixa de apenas imaginar possibilidades e começa a realizá-las.",
      "Use suas palavras para construir, sua alegria para fortalecer e seu talento para transformar.",
    ],
  },
  4: {
    titulo: "O poder da construção",
    introducao: [
      "Você possui capacidade para construir segurança e estabilidade.",
      "Sua perseverança ajuda a enfrentar desafios com responsabilidade.",
      "Entretanto, o excesso de preocupação pode tornar a vida pesada.",
      "Nem toda mudança representa uma ameaça àquilo que conquistou.",
      "Seu aprendizado é construir sem perder a liberdade.",
    ],
    aprofundamento: [
      "Quantas oportunidades você evitou por medo de sair da rotina?",
      "O número 4 representa disciplina, organização e perseverança. Seu desafio é não transformar responsabilidade em rigidez.",
      "Na vida pessoal, permita-se descansar sem culpa.",
      "Na vida afetiva, demonstre carinho além das obrigações.",
      "Na vida material, mantenha o planejamento, mas aceite novas possibilidades quando fizerem sentido.",
    ],
    evolucao: [
      "Sua segurança não depende de controlar cada detalhe.",
      "O desbloqueio começa quando você aprende a confiar na própria capacidade de adaptação.",
      "Construa uma vida sólida, mas deixe espaço para a alegria, a espontaneidade e o novo.",
    ],
  },
  5: {
    titulo: "O poder da liberdade",
    introducao: [
      "Você possui uma necessidade natural de movimento e novas experiências.",
      "Sua versatilidade permite descobrir caminhos diferentes.",
      "Entretanto, a busca constante por novidades pode dificultar a continuidade.",
      "Liberdade não significa ausência de compromisso.",
      "Seu aprendizado é escolher conscientemente o que merece permanecer.",
    ],
    aprofundamento: [
      "Quantas vezes você abandonou algo porque deixou de ser novidade?",
      "O número 5 representa transformação, movimento e adaptação. Seu desafio é desenvolver constância.",
      "Na vida pessoal, encontre equilíbrio entre novidade e estabilidade.",
      "Na vida afetiva, compreenda que compromisso não precisa significar aprisionamento.",
      "Na vida material, transforme sua versatilidade em resultados, evitando decisões impulsivas.",
    ],
    evolucao: [
      "A verdadeira liberdade nasce da consciência.",
      "Seu desbloqueio acontece quando você deixa de fugir das limitações e começa a escolher seus caminhos.",
      "Experimente, descubra e transforme, mas reconheça o valor daquilo que construiu.",
    ],
  },
  6: {
    titulo: "O poder do amor",
    introducao: [
      "Você possui uma grande capacidade de acolher e proteger.",
      "Sua dedicação pode proporcionar segurança às pessoas próximas.",
      "Entretanto, cuidar de todos pode fazer você esquecer de si.",
      "O amor não precisa ser demonstrado através de sacrifícios constantes.",
      "Seu aprendizado é oferecer carinho sem abandonar suas necessidades.",
    ],
    aprofundamento: [
      "Quantas responsabilidades você assumiu para evitar que outras pessoas sofressem?",
      "O número 6 representa família, harmonia e responsabilidade. Seu desafio é não transformar amor em controle.",
      "Na vida pessoal, reserve tempo para seus próprios desejos.",
      "Na vida afetiva, permita que cada pessoa assuma suas escolhas.",
      "Na vida material, valorize seu trabalho e estabeleça limites para sua generosidade.",
    ],
    evolucao: [
      "Você também merece o cuidado que oferece.",
      "O desbloqueio começa quando compreende que não precisa ser indispensável para ser amado.",
      "Cuide com carinho, compartilhe responsabilidades e aprenda a receber.",
    ],
  },
  7: {
    titulo: "O poder da sabedoria",
    introducao: [
      "Existe em você um universo interior que poucas pessoas conseguem conhecer.",
      "Sua capacidade de observar e compreender vai além das aparências.",
      "Entretanto, sua sensibilidade pode conduzir ao isolamento e à desconfiança.",
      "Nem sempre as pessoas compreendem sua maneira de amar.",
      "Seu grande aprendizado é transformar profundidade interior em liberdade emocional.",
    ],
    aprofundamento: [
      "Quantas vezes você permaneceu em silêncio quando desejava ser compreendido?",
      "O número 7 representa investigação, sabedoria e autoconhecimento. Sua mente procura respostas, mas nem tudo pode ser resolvido apenas pela análise.",
      "Na vida pessoal, confie mais em suas capacidades e evite o excesso de autocrítica.",
      "Na vida afetiva, permita que as pessoas conheçam seus sentimentos. Não espere que adivinhem aquilo que você não expressa.",
      "Na vida material, transforme conhecimento em oportunidades. Não espere dominar completamente uma situação para agir.",
    ],
    evolucao: [
      "Talvez seu maior obstáculo não esteja nas circunstâncias, mas na maneira como aprendeu a se proteger delas.",
      "Não permita que sua inteligência aprisione suas emoções ou que sua prudência impeça suas conquistas.",
      "Seu desbloqueio começa quando transforma conhecimento em ação e silêncio em comunicação consciente.",
    ],
  },
  8: {
    titulo: "O poder da realização",
    introducao: [
      "Você possui uma energia associada à liderança e à realização.",
      "Sua determinação pode transformar esforço em conquistas concretas.",
      "Entretanto, a necessidade de controlar resultados pode provocar desgaste.",
      "Seu valor não depende apenas daquilo que consegue conquistar.",
      "Seu aprendizado é utilizar o poder com equilíbrio e consciência.",
    ],
    aprofundamento: [
      "Quantas vezes você deixou de aproveitar o presente por pensar na próxima responsabilidade?",
      "O número 8 representa administração, autoridade e realização material. Seu desafio é equilibrar ambição e qualidade de vida.",
      "Na vida pessoal, reconheça suas conquistas sem cobranças permanentes.",
      "Na vida afetiva, substitua controle por confiança e diálogo.",
      "Na vida material, organize seus recursos e tome decisões conscientes, sem transformar dinheiro na única medida de sucesso.",
    ],
    evolucao: [
      "Você não precisa demonstrar força permanentemente.",
      "Seu desbloqueio acontece quando compreende que prosperidade também significa tranquilidade.",
      "Conquiste sem dominar, administre sem controlar tudo e aprenda a desfrutar aquilo que construiu.",
    ],
  },
  9: {
    titulo: "O poder da transformação",
    introducao: [
      "Você possui sensibilidade para compreender experiências e dificuldades humanas.",
      "Sua generosidade pode contribuir para transformar a vida de outras pessoas.",
      "Entretanto, ajudar não significa carregar o sofrimento alheio.",
      "Alguns ciclos precisam terminar para que novos caminhos apareçam.",
      "Seu aprendizado é desenvolver compaixão sem abandonar a si mesmo.",
    ],
    aprofundamento: [
      "Quantas vezes você permaneceu numa situação por acreditar que poderia transformar alguém?",
      "O número 9 representa compreensão, generosidade e encerramento de ciclos. Seu desafio é praticar o desapego.",
      "Na vida pessoal, reconheça quando uma experiência já cumpriu seu papel.",
      "Na vida afetiva, aprenda a perdoar sem aceitar situações que prejudiquem seu bem-estar.",
      "Na vida material, valorize seus talentos e estabeleça limites para aquilo que oferece.",
    ],
    evolucao: [
      "Seu passado não precisa determinar seu futuro.",
      "O desbloqueio começa quando você transforma experiências em sabedoria, sem carregar permanentemente suas dores.",
      "Ajude, compreenda e acolha, mas preserve sua própria caminhada.",
    ],
  },
  11: {
    titulo: "O poder da inspiração",
    introducao: [
      "Você possui uma sensibilidade capaz de perceber detalhes que passam despercebidos.",
      "Sua intuição pode inspirar ideias e novas maneiras de compreender a vida.",
      "Entretanto, a intensidade emocional pode provocar insegurança.",
      "Nem todo sentimento precisa transformar-se em preocupação.",
      "Seu aprendizado é unir inspiração, equilíbrio e confiança.",
    ],
    aprofundamento: [
      "Quantas vezes você duvidou de suas percepções por medo do julgamento alheio?",
      "O número mestre 11 representa inspiração, percepção e sensibilidade elevada. Seu desafio é encontrar equilíbrio emocional.",
      "Na vida pessoal, desenvolva confiança e discernimento.",
      "Na vida afetiva, expresse sentimentos e estabeleça limites saudáveis.",
      "Na vida material, transforme ideias inspiradoras em iniciativas práticas e sustentáveis.",
    ],
    evolucao: [
      "Sua sensibilidade pode tornar-se uma força quando acompanhada de consciência.",
      "O desbloqueio começa quando você deixa de temer sua intensidade interior.",
      "Inspire outras pessoas, mas lembre-se de cuidar da própria tranquilidade.",
    ],
  },
  22: {
    titulo: "O poder das grandes construções",
    introducao: [
      "Existe em você um potencial para transformar ideias em realizações significativas.",
      "Sua capacidade de organização pode contribuir para projetos importantes.",
      "Entretanto, grandes expectativas podem transformar-se em cobranças excessivas.",
      "Você não precisa assumir todas as responsabilidades.",
      "Seu aprendizado é construir sem sacrificar sua felicidade.",
    ],
    aprofundamento: [
      "Quantas vezes você acreditou que ninguém poderia realizar uma tarefa da mesma maneira que você?",
      "O número mestre 22 representa visão, construção e capacidade prática. Seu desafio é respeitar seus limites.",
      "Na vida pessoal, reconheça que descansar também faz parte da realização.",
      "Na vida afetiva, compartilhe decisões e permita que outras pessoas participem.",
      "Na vida material, desenvolva projetos com planejamento, paciência e propósito.",
    ],
    evolucao: [
      "Você não precisa carregar o mundo para demonstrar grandeza.",
      "Seu desbloqueio começa quando aprende a dividir responsabilidades e reconhecer pequenas conquistas.",
      "Construa algo significativo, mas inclua sua própria felicidade nesse projeto.",
    ],
  },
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

type Resposta = "sim" | "nao";
type Respostas = Record<string, Resposta>;

// Perguntas específicas por número: todas admitem respostas SIM ou NÃO.
// Cada item mantém pergunta em negrito e reflexão em itálico.
const perguntasPorNumero: Record<number, string[][]> = {
  1: [
    [
      "Você prefere tomar suas próprias decisões?: A autonomia é uma característica associada ao número 1.",
      "Você costuma dar o primeiro passo quando surge uma oportunidade?: Sua iniciativa pode abrir novos caminhos.",
      "Você sente dificuldade em pedir ajuda, mesmo quando precisa?: Ser independente não significa fazer tudo sozinho.",
    ],
    [
      "Você fica frustrado quando as coisas não acontecem do seu jeito?: A necessidade de controle pode gerar conflitos.",
      "Você já deixou de ouvir um conselho por acreditar que sabia a melhor solução?: Escutar também é uma forma de liderança.",
      "Você se cobra para ser forte o tempo todo?: Reconhecer limites não diminui seu valor.",
    ],
    [
      "Você gostaria de dividir responsabilidades com mais tranquilidade?: Compartilhar tarefas pode aliviar a sobrecarga.",
      "Você está disposto a ouvir antes de tomar decisões importantes?: O diálogo pode fortalecer suas escolhas.",
      "Você deseja liderar sua vida sem precisar controlar tudo?: Autonomia e confiança podem caminhar juntas.",
    ],
  ],
  2: [
    [
      "Você percebe quando alguém está triste, mesmo sem essa pessoa dizer nada?: A sensibilidade favorece a percepção dos sentimentos.",
      "Você costuma evitar discussões para manter a paz?: A harmonia tem grande importância para você.",
      "Você já concordou com alguém apenas para não desagradar?: O desejo de agradar pode esconder sua opinião.",
    ],
    [
      "Você sente culpa quando precisa dizer não?: Estabelecer limites é uma forma de respeito próprio.",
      "Você depende da opinião de outras pessoas para se sentir seguro em uma decisão?: Sua voz também merece confiança.",
      "Você costuma cuidar dos sentimentos alheios e deixar os seus para depois?: A reciprocidade começa quando você se inclui.",
    ],
    [
      "Você deseja expressar seus sentimentos com mais liberdade?: Falar com clareza pode aproximar as pessoas.",
      "Você está disposto a estabelecer limites sem se desculpar por tudo?: Respeitar-se não significa abandonar ninguém.",
      "Você gostaria de confiar mais nas próprias escolhas?: Sensibilidade e autonomia podem se complementar.",
    ],
  ],
  3: [
    [
      "Você gosta de compartilhar ideias e conversar com as pessoas?: A comunicação é uma força associada ao número 3.",
      "Você costuma ter muitas ideias ao mesmo tempo?: A criatividade pode abrir diferentes possibilidades.",
      "Você usa o humor para aliviar situações difíceis?: A leveza pode ser um recurso importante.",
    ],
    [
      "Você já começou um projeto com entusiasmo e o abandonou antes de terminar?: A dispersão pode dificultar realizações.",
      "Você evita falar sobre tristezas para não preocupar os outros?: Nem todo sentimento precisa ser escondido atrás de um sorriso.",
      "Você sente dificuldade em escolher uma prioridade entre tantas ideias?: Foco pode transformar inspiração em resultado.",
    ],
    [
      "Você está disposto a concluir um projeto antes de começar outro?: A continuidade fortalece seus talentos.",
      "Você gostaria de expressar o que sente sem disfarçar suas emoções?: Autenticidade aprofunda os vínculos.",
      "Você deseja transformar sua criatividade em algo concreto?: Dar forma às ideias é parte da evolução.",
    ],
  ],
  4: [
    [
      "Você se sente mais tranquilo quando tudo está organizado?: A estrutura traz segurança ao número 4.",
      "Você costuma cumprir seus compromissos mesmo quando está cansado?: A responsabilidade é uma de suas forças.",
      "Você prefere planejar antes de tomar uma decisão?: A prudência ajuda a construir estabilidade.",
    ],
    [
      "Você fica desconfortável quando os planos mudam de repente?: A rigidez pode tornar as mudanças mais difíceis.",
      "Você sente culpa quando descansa e ainda há tarefas pendentes?: Descanso também faz parte de uma vida equilibrada.",
      "Você já recusou uma oportunidade por medo de perder a segurança?: Nem toda novidade ameaça o que foi construído.",
    ],
    [
      "Você gostaria de lidar melhor com imprevistos?: Flexibilidade não elimina sua organização.",
      "Você está disposto a reservar tempo para o prazer e o descanso?: A vida não precisa ser feita apenas de obrigações.",
      "Você deseja construir segurança sem ter de controlar cada detalhe?: Confiar na própria adaptação traz liberdade.",
    ],
  ],
  5: [
    [
      "Você sente vontade de conhecer lugares e experiências diferentes?: O movimento é uma característica do número 5.",
      "Você se adapta com facilidade quando a rotina muda?: A versatilidade ajuda diante do inesperado.",
      "Você valoriza muito sua liberdade de escolha?: A independência faz parte da sua motivação.",
    ],
    [
      "Você perde o interesse quando uma atividade se torna repetitiva?: A busca por novidades pode dificultar a continuidade.",
      "Você já tomou uma decisão por impulso e depois se arrependeu?: A pressa pode esconder consequências importantes.",
      "Você sente dificuldade em manter compromissos por muito tempo?: Constância e liberdade não precisam ser opostas.",
    ],
    [
      "Você está disposto a concluir o que começou, mesmo quando o entusiasmo diminui?: A perseverança dá direção à sua energia.",
      "Você gostaria de tomar decisões com mais calma?: Escolhas conscientes ampliam a liberdade.",
      "Você deseja viver novas experiências sem abandonar o que é importante?: Equilíbrio também é uma forma de transformação.",
    ],
  ],
  6: [
    [
      "Você costuma perceber quando alguém da família precisa de apoio?: O cuidado é uma expressão do número 6.",
      "Você gosta de criar um ambiente acolhedor para quem ama?: A harmonia tem valor especial para você.",
      "Você frequentemente assume responsabilidades para ajudar outras pessoas?: Sua dedicação pode ser uma grande qualidade.",
    ],
    [
      "Você já deixou suas necessidades de lado para cuidar de alguém?: A generosidade precisa incluir você.",
      "Você se preocupa quando as pessoas queridas fazem escolhas diferentes das suas?: Cuidar não significa decidir pelo outro.",
      "Você sente dificuldade em receber ajuda quando é você quem precisa?: O afeto também se expressa ao aceitar cuidado.",
    ],
    [
      "Você está disposto a dizer não quando uma responsabilidade ultrapassa seus limites?: Limites protegem sua energia.",
      "Você gostaria de permitir que as pessoas resolvam seus próprios problemas?: Amar também envolve confiar.",
      "Você deseja reservar mais tempo para seus próprios sonhos?: Seu bem-estar merece a mesma atenção que você oferece.",
    ],
  ],
  7: [
    [
      "Você costuma refletir bastante antes de compartilhar seus pensamentos?: A introspecção é uma característica do número 7.",
      "Você prefere momentos de silêncio para organizar suas ideias?: O recolhimento pode favorecer a clareza.",
      "Você gosta de investigar assuntos até compreender seus detalhes?: A busca pelo conhecimento alimenta sua curiosidade.",
    ],
    [
      "Você já ficou em silêncio quando desejava ser compreendido?: Guardar sentimentos pode aumentar a distância entre as pessoas.",
      "Você já perdeu uma oportunidade por analisar demais antes de agir?: A prudência excessiva pode se tornar insegurança.",
      "Você sente dificuldade em confiar nas pessoas depois de uma decepção?: A autoproteção pode acabar se tornando isolamento.",
    ],
    [
      "Você gostaria de expressar seus sentimentos com mais facilidade?: A comunicação pode fortalecer seus vínculos.",
      "Você está disposto a agir mesmo sem ter todas as respostas?: A experiência também ensina.",
      "Você deseja confiar mais em si sem se afastar das pessoas?: Sabedoria e proximidade podem coexistir.",
    ],
  ],
  8: [
    [
      "Você gosta de estabelecer metas e acompanhar seus resultados?: A realização é um tema importante do número 8.",
      "Você se sente motivado ao assumir responsabilidades?: Sua capacidade de organização pode favorecer projetos.",
      "Você valoriza a independência financeira?: Segurança material pode representar liberdade de escolha.",
    ],
    [
      "Você se cobra mesmo depois de alcançar uma conquista importante?: A exigência constante pode impedir a satisfação.",
      "Você já priorizou o trabalho e deixou momentos pessoais para depois?: Sucesso também envolve qualidade de vida.",
      "Você sente dificuldade em delegar decisões importantes?: Confiar em outras pessoas não diminui sua autoridade.",
    ],
    [
      "Você gostaria de celebrar suas conquistas sem pensar imediatamente na próxima meta?: Reconhecer o presente faz parte da prosperidade.",
      "Você está disposto a equilibrar trabalho e vida pessoal?: Resultados sustentáveis precisam de bem-estar.",
      "Você deseja exercer sua liderança com mais diálogo e menos controle?: Autoridade e respeito podem caminhar juntos.",
    ],
  ],
  9: [
    [
      "Você se emociona ao conhecer as dificuldades de outras pessoas?: A empatia é um tema associado ao número 9.",
      "Você sente satisfação quando consegue ajudar alguém?: A generosidade pode dar sentido às suas ações.",
      "Você costuma refletir sobre o significado das experiências que viveu?: A compreensão do passado pode trazer amadurecimento.",
    ],
    [
      "Você já permaneceu em uma relação esperando conseguir mudar a outra pessoa?: Ajudar não significa assumir a vida de alguém.",
      "Você sente dificuldade em encerrar ciclos que já não fazem bem?: O desapego pode abrir espaço para o novo.",
      "Você costuma carregar preocupações que pertencem a outras pessoas?: Compaixão não exige absorver todo sofrimento.",
    ],
    [
      "Você está disposto a se afastar de situações que prejudicam seu bem-estar?: Encerrar um ciclo pode ser um gesto de cuidado.",
      "Você gostaria de ajudar as pessoas sem esquecer de suas próprias necessidades?: Generosidade também precisa de limites.",
      "Você deseja transformar experiências dolorosas em aprendizado?: O passado pode ensinar sem determinar seu futuro.",
    ],
  ],
  11: [
    [
      "Você costuma perceber mudanças sutis no comportamento das pessoas?: A percepção sensível é associada ao número mestre 11.",
      "Você tem ideias que surgem de maneira intuitiva?: A inspiração pode abrir caminhos criativos.",
      "Você sente emoções com bastante intensidade?: A sensibilidade pode ampliar suas experiências.",
    ],
    [
      "Você já deixou de compartilhar uma ideia por medo de ser julgado?: O receio da crítica pode silenciar sua inspiração.",
      "Você se preocupa demais com situações que ainda não aconteceram?: A imaginação também pode alimentar a ansiedade.",
      "Você sente dificuldade em separar suas emoções das emoções de outras pessoas?: Perceber o outro não exige carregar tudo consigo.",
    ],
    [
      "Você gostaria de confiar mais em suas percepções sem agir por impulso?: Intuição e discernimento se fortalecem juntos.",
      "Você está disposto a transformar suas ideias em ações práticas?: A inspiração ganha força quando encontra direção.",
      "Você deseja cultivar mais tranquilidade emocional no dia a dia?: Cuidar de si ajuda a expressar seu potencial.",
    ],
  ],
  22: [
    [
      "Você gosta de transformar grandes ideias em planos concretos?: A construção é um tema do número mestre 22.",
      "Você costuma enxergar possibilidades de longo prazo em seus projetos?: A visão de futuro pode orientar suas escolhas.",
      "Você sente satisfação ao organizar pessoas e recursos para alcançar uma meta?: A capacidade prática pode favorecer realizações coletivas.",
    ],
    [
      "Você já assumiu responsabilidades demais por achar que ninguém faria tão bem quanto você?: A sobrecarga pode acompanhar o desejo de excelência.",
      "Você se frustra quando um projeto importante avança mais devagar do que esperava?: Grandes construções exigem paciência.",
      "Você costuma adiar o descanso para terminar mais uma tarefa?: Seu bem-estar não deve ficar sempre em segundo plano.",
    ],
    [
      "Você está disposto a compartilhar responsabilidades em seus projetos?: A colaboração fortalece realizações duradouras.",
      "Você gostaria de reconhecer pequenas conquistas ao longo do caminho?: O progresso também merece celebração.",
      "Você deseja realizar algo significativo sem sacrificar sua vida pessoal?: Seu propósito precisa incluir sua felicidade.",
    ],
  ],
};

// Separa a pergunta principal da reflexão numerológica, sem alterar os textos.
function separarPergunta(texto: string): { pergunta: string; descricao: string } {
  const doisPontos = texto.indexOf(": ");
  if (doisPontos !== -1) {
    return {
      pergunta: texto.slice(0, doisPontos),
      descricao: texto.slice(doisPontos + 2),
    };
  }

  const prefixo = "Você já percebeu na sua vida que ";
  if (texto.startsWith(prefixo)) {
    return {
      pergunta: "Você já percebeu esta situação na sua vida?",
      descricao: texto.slice(prefixo.length),
    };
  }

  return { pergunta: texto, descricao: "" };
}

const pagamentoMapa = "https://pay.infinitepay.io/oscar_jose_ahumada_/Ri1B-3FuVoIjrRH-395,00";
const niveis = [
  { nome: "DESCOBERTA", subtitulo: "O despertar do seu nome" },
  { nome: "CONSCIÊNCIA", subtitulo: "Compreenda seus caminhos" },
  { nome: "TRANSFORMAÇÃO", subtitulo: "Desperte seu verdadeiro poder" },
];

export default function DespertarPage() {
  const [nome, setNome] = useState("");
  const [nomeConfirmado, setNomeConfirmado] = useState("");
  const [fase, setFase] = useState(0);
  const [erro, setErro] = useState("");
  const [respostas, setRespostas] = useState<Respostas>({});
  const [mostrarOfertaMapa, setMostrarOfertaMapa] = useState(false);
  const [interesse, setInteresse] = useState<"consulta" | "mentoria" | "aula" | "">("");

  // Ao avançar de nível, mostrar o início das novas perguntas.
  useEffect(() => {
    if (fase > 0) window.scrollTo({ top: 0, behavior: "instant" });
  }, [fase]);

  const numero = nomeConfirmado ? calcularNumero(nomeConfirmado) : null;
  const diagnostico = numero !== null ? diagnosticos[numero] : null;
  const primeiroNome = nomeConfirmado.trim().split(/\s+/)[0] || "";
  const nomeExibicao = primeiroNome
    ? primeiroNome.charAt(0).toUpperCase() + primeiroNome.slice(1).toLowerCase()
    : "";
  const perguntas = numero !== null ? perguntasPorNumero[numero] ?? [] : [];
  const perguntasAtuais = fase > 0 ? perguntas[fase - 1] ?? [] : [];
  const concluiuEtapa = fase > 0 && perguntasAtuais.every((_, i) => Boolean(respostas[`${fase}-${i}`]));

  function iniciar() {
    const valor = nome.trim();
    if (!calcularNumero(valor)) {
      setErro("Digite seu primeiro nome utilizando apenas letras.");
      return;
    }
    setErro("");
    setNomeConfirmado(valor);
    setRespostas({});
    setMostrarOfertaMapa(false);
    setInteresse("");
    setFase(1);
  }

  function reiniciar() {
    setNome("");
    setNomeConfirmado("");
    setFase(0);
    setErro("");
    setRespostas({});
    setMostrarOfertaMapa(false);
    setInteresse("");
  }

  function compartilhar() {
    const mensagem =
      "Quero compartilhar uma experiência de autoconhecimento com você. " +
      "Descubra o poder do seu nome através da Numerologia Latina de Oscar Ahumada: " +
      "https://www.oscarahumada.com.br/despertar";
    window.open(`https://wa.me/?text=${encodeURIComponent(mensagem)}`, "_blank", "noopener,noreferrer");
  }

  function continuar() {
    if (!concluiuEtapa) return;
    if (fase === 1) {
      setFase(2);
    } else if (fase === 2) {
      setFase(3);
    } else {
      setMostrarOfertaMapa(true);
    }
  }

  const cardEstilo = fase === 1
    ? "bg-[#f0e9dc] text-[#473827] border-[#d9c49b]"
    : fase === 2
      ? "bg-[#183d59] text-white border-[#55758c]"
      : "bg-[#211b2f] text-white border-[#cdaa57]";
  const textoSecundario = fase === 1 ? "text-[#665640]" : "text-[#e6dfee]";

  return (
    <main className="min-h-screen bg-[#f8f5ef] px-4 py-8 text-[#302b27] sm:py-12">
      <div className="mx-auto w-full max-w-xl">
        <div className="overflow-hidden rounded-3xl bg-white shadow-xl shadow-black/5">
          <div className="relative aspect-square w-full bg-[#eee8dd]">
            <Image
              src="/images/oscar-mentoria-topo.png"
              alt="Oscar Ahumada convidando você para uma jornada de autoconhecimento"
              fill
              priority
              sizes="(max-width: 640px) 100vw, 576px"
              className="object-cover"
            />
          </div>

          <div className="px-5 py-8 sm:px-10 sm:py-10">
            {fase === 0 && (
              <section className="rounded-2xl bg-[#0B192B] px-5 py-8 text-center text-white sm:px-8 sm:py-10">
                <h1 className="font-serif text-3xl font-semibold uppercase leading-tight text-[#D6AE51] sm:text-4xl">
                  DESPERTE O PODER QUE SEU NOME TEM
                </h1>
                <form
                  onSubmit={(event) => { event.preventDefault(); iniciar(); }}
                  className="mt-8"
                >
                  <label htmlFor="nome" className="mb-2 block text-left text-sm font-medium">
                    Qual é o seu primeiro nome?
                  </label>
                  <input
                    id="nome"
                    type="text"
                    value={nome}
                    onChange={(event) => setNome(event.target.value)}
                    placeholder="Digite seu primeiro nome"
                    autoComplete="given-name"
                    maxLength={60}
                    className="w-full rounded-xl border border-[#d8d0c3] bg-white px-4 py-4 text-base text-[#302b27] outline-none transition placeholder:text-[#82786d] focus:border-[#D6AE51] focus:ring-2 focus:ring-[#D6AE51]/20"
                  />
                  {erro && <p role="alert" className="mt-2 text-left text-sm text-red-700">{erro}</p>}
                  <button type="submit" className="mt-5 w-full rounded-xl bg-[#D6AE51] px-5 py-4 font-bold text-[#0B192B] transition hover:bg-[#e7c878]">
                    CONHECER O PODER DO MEU NOME
                  </button>
                </form>
              </section>
            )}

            {fase > 0 && diagnostico && (
              <article>
                <div className="text-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a17d42]">Sua jornada de autoconhecimento</p>
                  <h1 className="mt-3 break-words font-serif text-3xl sm:text-4xl">{nomeExibicao}</h1>
                  <h2 className="mt-3 font-serif text-xl text-[#a17d42] sm:text-2xl">{diagnostico.titulo}</h2>
                  <p className="mt-2 text-sm text-[#746b61]">Etapa {fase} de 3</p>
                  <div className="mt-5 flex gap-2" aria-label={`Etapa ${fase} de 3`}>
                    {[1, 2, 3].map((etapa) => (
                      <span key={etapa} className={`h-1.5 flex-1 rounded-full ${fase >= etapa ? "bg-[#b28a50]" : "bg-[#e8e2d9]"}`} />
                    ))}
                  </div>
                </div>

                <section className={`mt-7 rounded-2xl border p-5 sm:p-6 ${cardEstilo}`}>
                  <p className={`text-xs font-bold tracking-[0.18em] ${fase === 1 ? "text-[#80663d]" : "text-[#e7c878]"}`}>
                    NÍVEL {fase} — {niveis[fase - 1].nome}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl">{niveis[fase - 1].subtitulo}</h3>
                  <p className={`mt-3 text-sm leading-6 ${textoSecundario}`}>
                    Responda com sinceridade. Não existem respostas certas ou erradas.
                  </p>
                  <div className="mt-6 space-y-6">
                    {perguntasAtuais.map((pergunta, index) => (
                      <fieldset key={`${fase}-${index}`} className="border-t border-current/20 pt-5">
                        <legend className="float-left w-full text-base leading-7">
                          <strong className="block font-bold">
                            {index + 1}. {separarPergunta(pergunta).pergunta}
                          </strong>
                        </legend>
                        <div className="clear-both flex gap-3 pt-4">
                          {(["sim", "nao"] as const).map((opcao) => {
                            const selecionado = respostas[`${fase}-${index}`] === opcao;
                            return (
                              <label key={opcao} className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm font-semibold transition ${selecionado ? "border-[#d6ae51] bg-[#d6ae51] text-[#211b2f]" : "border-current/30 bg-white/10"}`}>
                                <input
                                  type="radio"
                                  name={`pergunta-${fase}-${index}`}
                                  value={opcao}
                                  checked={selecionado}
                                  onChange={() => setRespostas((atual) => ({ ...atual, [`${fase}-${index}`]: opcao }))}
                                  className="accent-[#a17d42]"
                                />
                                {opcao === "sim" ? "SIM" : "NÃO"}
                              </label>
                            );
                          })}
                        </div>
                      </fieldset>
                    ))}
                  </div>
                </section>

                {fase === 1 && (
                  <div className="mt-7 space-y-4 text-base leading-7 text-[#403a34]">
                    {diagnostico.introducao.map((paragrafo, index) => <p key={`intro-${index}`}>{paragrafo}</p>)}
                  </div>
                )}

                {fase === 2 && (
                  <section className="mt-8">
                    <h3 className="font-serif text-2xl">Aprenda a utilizar seu poder</h3>
                    <div className="mt-5 space-y-5 text-base leading-8">
                      {diagnostico.aprofundamento.map((paragrafo, index) => <p key={`profundo-${index}`}>{paragrafo}</p>)}
                    </div>
                  </section>
                )}

                {fase === 3 && (
                  <section className="mt-8">
                    <h3 className="font-serif text-2xl">Desbloqueie o caminho da sua evolução</h3>
                    <div className="mt-5 space-y-5 text-base leading-8">
                      {diagnostico.evolucao.map((paragrafo, index) => <p key={`evolucao-${index}`}>{paragrafo}</p>)}
                    </div>
                  </section>
                )}

                {fase === 3 && mostrarOfertaMapa && (
                  <section className="mt-8 rounded-2xl border border-[#cdaa57] bg-[#211b2f] p-5 text-center text-white">
                    <p className="text-sm font-bold uppercase tracking-wider text-[#e7c878]">Jornada concluída — Oferta especial</p>
                    <h3 className="mt-3 font-serif text-2xl">Mapa Numerológico Pessoal Completo em Texto</h3>
                    <p className="mt-4 text-sm text-white/70 line-through">De R$ 800,00</p>
                    <p className="mt-1 text-4xl font-bold text-[#e7c878]">R$ 395,00</p>
                    <p className="mt-2 text-sm">Ou 10 vezes de R$ 39,50*</p>
                    <a href={pagamentoMapa} target="_blank" rel="noopener noreferrer" className="mt-6 block rounded-xl bg-[#d6ae51] px-5 py-4 font-bold text-[#211b2f]">
                      QUERO MEU MAPA POR R$ 395,00
                    </a>
                    <p className="mt-3 text-xs text-white/70">*Parcelamento sujeito às condições apresentadas no checkout.</p>
                  </section>
                )}

                {fase === 3 && mostrarOfertaMapa && (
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

                {fase === 3 && mostrarOfertaMapa && (
                  <>
                    <div className="mt-9 rounded-2xl bg-[#f8f5ef] p-5">
                      <h3 className="font-serif text-xl">Seu nome é apenas o começo</h3>
                      <p className="mt-4 leading-7">Sua data de nascimento revela outra dimensão importante do autoconhecimento: o seu Destino.</p>
                      <p className="mt-4 leading-7">Com a Numerologia Latina de Oscar Ahumada, você poderá aprofundar a compreensão dos seus talentos, reconhecer comportamentos que dificultam suas realizações e descobrir caminhos para uma vida mais consciente.</p>
                      <a href="https://www.oscarahumada.com.br" className="mt-6 block rounded-xl bg-[#172b43] px-5 py-4 text-center font-semibold text-white">QUERO CONHECER MEU DESTINO</a>
                    </div>



                    <div className="mt-9 text-center">
                      <h3 className="font-serif text-2xl">Compartilhe esta descoberta</h3>
                      <p className="mt-4 leading-7">Convide três amigas para descobrir o poder que existe em seus próprios nomes.</p>
                      <button type="button" onClick={compartilhar} className="mt-5 w-full rounded-xl border border-[#b28a50] px-5 py-4 font-semibold text-[#80602e] transition hover:bg-[#f8f5ef]">
                        COMPARTILHAR COM 3 AMIGAS
                      </button>
                      <p className="mt-3 text-xs text-[#82786d]">Escolha as destinatárias no WhatsApp.</p>
                    </div>
                  </>
                )}

                {!mostrarOfertaMapa && (
                  <button type="button" disabled={!concluiuEtapa} onClick={continuar} className="mt-9 w-full rounded-xl bg-[#172b43] px-5 py-4 font-semibold text-white transition hover:bg-[#253e5a] disabled:cursor-not-allowed disabled:opacity-50">
                    {fase === 1 ? "AVANÇAR PARA O NÍVEL 2" : fase === 2 ? "AVANÇAR PARA O NÍVEL 3" : "CONHECER MINHA OFERTA ESPECIAL"}
                  </button>
                )}
                <button type="button" onClick={reiniciar} className="mt-6 w-full py-3 text-sm text-[#746b61] underline underline-offset-4">Consultar outro nome</button>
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
