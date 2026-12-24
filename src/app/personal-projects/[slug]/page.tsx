import type { Metadata } from "next";
import { notFound } from "next/navigation";
import content from "../../../content.json";
import { rich } from "../../../lib/rich";
import { Nav } from "../../../lib/nav";
import { EvidenceImage } from "../../../lib/evidence-image";
import { Monogram, FooterQuote } from "../../../lib/chrome";

export function generateStaticParams() {
  return content.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.title} | Indra Kuswara`;
  const description = project.summary;
  const ogImage =
    slug === "ujicatat"
      ? [
          {
            url: "/ujicatat/og-preview.jpg",
            width: 1200,
            height: 630,
            alt: "UjiCatat: test cases, suites, runs, evidence. One home.",
          },
        ]
      : undefined;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `/personal-projects/${slug}`,
      siteName: "Indra Kuswara | QA Engineer",
      images: ogImage,
    },
    twitter: {
      card: ogImage ? "summary_large_image" : "summary",
      title,
      description,
      images: ogImage ? ["/ujicatat/og-preview.jpg"] : undefined,
    },
  };
}

export default async function PersonalProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = content.projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="page">
      <header>
        <div className="top">
          <Monogram />
          <div>
            <p className="name">Indra Kuswara</p>
            <p className="back">
              <a href="/personal-projects">&larr; Personal Projects</a>
            </p>
          </div>
        </div>
        <hr className="rule" />
        <h1>{project.title}</h1>
        <p className="role">{project.tagline}</p>
        <p className="lede">{rich(project.body)}</p>
        <p className="tools-line">Tools: {project.tools}</p>
        {"url" in project && project.url ? (
          <p>
            <a href={project.url} target="_blank" rel="noreferrer">
              {project.linkLabel}
            </a>
          </p>
        ) : null}
        {slug === "ujicatat" ? (
          <p>
            <a href="https://ujicatat.vercel.app" target="_blank" rel="noreferrer">
              ujicatat.vercel.app
            </a>
          </p>
        ) : null}
        <Nav />
        {slug === "ujicatat" ? (
          <video
            className="case-video"
            controls
            preload="none"
            poster="/ujicatat/poster-v2.jpg"
            src="/ujicatat/ujicatat-promo-v2.mp4"
          />
        ) : null}
      </header>

      <section>
        <h2 className="project-h">The flow</h2>
        <div className="flowchart-figure">
          <EvidenceImage
            src={project.flowchart.src}
            alt={project.flowchart.alt}
            caption={project.flowchart.caption}
          />
        </div>
      </section>

      {project.sections.map((section) => (
        <section key={section.title}>
          <h2 className="project-h">{section.title}</h2>
          <p>{rich(section.body)}</p>
          {"img" in section && section.img ? (
            <EvidenceImage
              src={section.img}
              alt={section.alt}
              caption={section.caption}
            />
          ) : null}
        </section>
      ))}

      <footer>
        <p className="footer-links">
          <a href="/personal-projects">All personal projects</a>
          {" · "}
          <a href="/">Back to portfolio</a>
        </p>
        <FooterQuote />
      </footer>
    </main>
  );
}
