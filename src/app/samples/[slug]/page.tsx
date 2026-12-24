import type { Metadata } from "next";
import { Nav } from "../../../lib/nav";
import { notFound } from "next/navigation";
import content from "../../../content.json";
import { Monogram, FooterQuote } from "../../../lib/chrome";

type Block =
  | { type: "h"; text: string }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] };

export const dynamicParams = false;

export function generateStaticParams() {
  return content.samples.map((sample) => ({ slug: sample.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sample = content.samples.find((s) => s.slug === slug);
  if (!sample) return {};
  return {
    title: `${sample.title} | Indra Kuswara`,
    description: sample.summary,
  };
}

export default async function SamplePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sample = content.samples.find((s) => s.slug === slug);
  if (!sample) notFound();

  return (
    <main className="page">
      <header>
        <div className="top">
          <Monogram />
          <div>
            <p className="name">Indra Kuswara</p>
            <p className="back">
              <a href="/#samples">&larr; Back to portfolio</a>
            </p>
          </div>
        </div>
        <hr className="rule" />
        <h1>{sample.title}</h1>
        <p className="sample-note">{sample.summary}</p>
        <Nav />
      </header>
      {(sample.blocks as Block[]).map((block, i) => {
        if (block.type === "h")
          return (
            <h2 className="sample-h" key={i}>
              {block.text}
            </h2>
          );
        if (block.type === "p") return <p key={i}>{block.text}</p>;
        if (block.type === "list")
          return (
            <ul key={i}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        return (
          <div
            className="table-wrap"
            key={i}
            tabIndex={0}
            role="region"
            aria-label={sample.title}
          >
            <table aria-label={sample.title}>
              <thead>
                <tr>
                  {block.head.map((head) => (
                    <th key={head} scope="col">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
      <footer>
        <p className="footer-links">
          <a href="/#samples">&larr; Back to portfolio</a>
          {" · "}
          <a href="/IndraKuswara_CV.pdf" download>
            Download CV
          </a>
        </p>
        <FooterQuote />
      </footer>
    </main>
  );
}
