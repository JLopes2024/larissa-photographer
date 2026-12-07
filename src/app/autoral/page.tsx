import { readdir } from "node:fs/promises";
import path from "node:path";

import Footer from "@/components/layout/Footer";
import { createPageMetadata } from "@/lib/seo";

import AnaFlaviaCarousel from "./AnaFlaviaCarousel";
import FotoCarousel from "./FotoCarousel";
import styles from "./page.module.css";

export const metadata = createPageMetadata({
  title: "Autoral",
  description:
    "Conheça os projetos autorais de Larissa Photographer e suas participações em festivais de fotografia.",
  path: "/autoral",
});

const fichaTecnica = [
  [
    "Fotografia",
    "Larissa Andrade"
  ],
  [
    "Direção criativa",
    "Larissa Andrade"
  ],
  [
    "Modelo",
    "Ana Flavia Antenucci"
  ],
  [
    "Styling",
    "Larissa Andrade e Ana Flavia Antenucci"
  ],
  [
    "Beleza (make e cabelo)",
    "Ana Flavia Antenucci"
  ],
  [
    "Local",
    "Theatro Municipal de São Paulo"
  ],
  [
    "Ano",
    "2025"
  ]
] as const;

const eventos = [
  {
    id: "fau-fest",
    secao: "Festivais",
    titulo: "FAU FEST | Cobertura fotográfica 2026",
    pasta: "faufest",
    nomeArquivo: /^FAUFEST\d+\.(?:jpe?g|png|webp|avif)$/i,
    formato: "vertical",
    paragrafos: [
  "Ser uma das alunas selecionadas para realizar a cobertura fotográfica do FAU Fest 2026 foi uma oportunidade de explorar meu olhar fotográfico dentro do universo da moda.",
  "Com uma proposta voltada aos bastidores e aos retratos, busquei registrar os modelos já produzidos, valorizando as composições, os detalhes das produções e a personalidade de cada um.",
  "Meu olhar estava direcionado não apenas às roupas, mas também às expressões, poses e individualidades que fazem parte da construção visual da moda. Através dos retratos, a intenção foi valorizar cada modelo e registrar a identidade presente em cada produção.",
  "Essa experiência me permitiu explorar a fotografia de moda em um novo contexto, compreendendo também a importância dos bastidores na construção de uma narrativa visual."
]
  },
  {
    id: "tiradentes",
    secao: "Premiações",
    titulo: "CARTAS À TERRA | 15º Festival de Fotografia de Tiradentes 2026",
    pasta: "festival-tiradentes",
    nomeArquivo: /^FESTIVALTIRADENTES\d+\.(?:jpe?g|png|webp|avif)$/i,
    formato: "horizontal",
    paragrafos: [
  "Ter minhas fotografias selecionadas para a categoria de projeção “Cartas à Terra”, no 15º Festival de Fotografia de Tiradentes, foi um reconhecimento importante para minha trajetória e para meu olhar fotográfico.",
  "A proposta de pensar a fotografia como uma forma de expressão, reflexão e conexão com o mundo torna essa experiência ainda mais significativa. Fazer parte de um festival que reúne diferentes perspectivas e narrativas visuais é também uma oportunidade de compartilhar meu olhar e permitir que minhas imagens encontrem outras interpretações.",
  "Essa seleção representa não apenas a valorização de um trabalho, mas também um incentivo para continuar explorando a fotografia como linguagem, expressão e possibilidade de contar histórias."
]
  },
] as const;

async function GaleriaDaEntrada({ entrada }: { entrada: (typeof eventos)[number] }) {
  const { titulo } = entrada;

  const diretorio = path.join(
    process.cwd(),
    "public",
    "images",
    "festivais",
    entrada.pasta
  );

  const arquivos = await readdir(diretorio, { withFileTypes: true });

  const fotos = arquivos
    .filter(
      (arquivo) => arquivo.isFile() && entrada.nomeArquivo.test(arquivo.name)
    )
    .map((arquivo) => arquivo.name)
    .sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }))
    .map((nome, indice) => ({
      src: `/images/festivais/${entrada.pasta}/${nome}`,
      alt: `${titulo}, fotografia ${indice + 1}`,
    }));

  return (
    <FotoCarousel
      titulo={titulo}
      fotos={fotos}
      formato={entrada.formato}
    />
  );
}

export default function AutoralPage() {
  return (
    <>
      <main className={styles.page}>
        <header className={styles.intro}>
          <div className={styles.container}>
            <h1 className={styles.title}>Autoral</h1>
          </div>
        </header>
        <section className={styles.section} aria-labelledby="titulo-projetos">
          <div className={styles.container}>
            <h2 id="titulo-projetos" className={styles.sectionTitle}>Projetos autorais</h2>
            <article id="ana-flavia" className={styles.entry}>
              <h3 className={styles.entryTitle}>Moda urbana e a cultura do pertencimento</h3>
              <div className={styles.gallery}><AnaFlaviaCarousel /></div>
              <div className={styles.copy}>
                <p>Este trabalho autoral foi pensado para transmitir a moda urbana em frente ao Theatro Municipal de São Paulo. Ao desenvolver o ensaio, as cores das roupas da modelo foram escolhidas para transmitir ousadia sem perder a leveza dos detalhes, unindo a força do jeans à identidade urbana que São Paulo representa.</p>
                <p><strong className={styles.realce}>Mas a proposta vai além da moda.</strong></p>
                <p>Conhecendo a história do Theatro Municipal, um espaço construído a partir de referências culturais da elite paulistana, surgiu a intenção de trazer uma nova perspectiva sobre esse lugar. Durante muito tempo, o Theatro foi associado a uma cultura elitizada, marcada por barreiras sociais e raciais.</p>
                <p>Hoje, este projeto busca representar uma mudança de perspectiva: a presença negra ocupando e fazendo parte de espaços que também pertencem à sua história e à sua cultura.</p>
                <p>É sobre representatividade, cultura e pertencimento. É sobre reconhecer que esses espaços também são nossos e que <em className={styles.realce}>a presença negra não precisa pedir licença para existir, ocupar e contar suas próprias histórias.</em></p>
                <h4 className={styles.creditsTitle}>Ficha técnica</h4>
                <dl className={styles.credits}>
                  {fichaTecnica.map(([funcao, nome]) => (
                    <div key={funcao}><dt>{funcao}</dt><dd>{nome}</dd></div>
                  ))}
                </dl>
              </div>
            </article>
            <article id="projeto-integrador" className={styles.entry}>
              <h3 className={styles.entryTitle}>Projeto Integrador</h3>
            </article>
          </div>
        </section>
        {eventos.map((evento) => (
          <section key={evento.id} id={evento.id} className={styles.section} aria-labelledby={`titulo-${evento.id}`}>
            <div className={styles.container}>
              <h2 className={styles.sectionTitle}>{evento.secao}</h2>
              <article className={styles.entry}>
                <h3 id={`titulo-${evento.id}`} className={styles.entryTitle}>{evento.titulo}</h3>
                <div className={styles.gallery}><GaleriaDaEntrada entrada={evento} /></div>
                <div className={styles.copy}>
                  {evento.paragrafos.map((texto) => <p key={texto}>{texto}</p>)}
                </div>
              </article>
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
