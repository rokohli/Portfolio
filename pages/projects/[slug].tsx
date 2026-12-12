import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import Layout from "@/components/Layout";
import ProjectArticle from "@/components/ProjectArticle";
import { caseOrder, listedProjects, projectDetails } from "@/lib/content";

export const getStaticPaths = (() => ({
  paths: listedProjects.map(({ slug }) => ({ params: { slug } })),
  fallback: false,
})) satisfies GetStaticPaths;

export const getStaticProps = (({ params }) => {
  const project = listedProjects.find(({ slug }) => slug === params?.slug);
  if (!project) return { notFound: true };
  const index = caseOrder.indexOf(project.slug);
  const next = listedProjects.find(({ slug }) => slug === caseOrder[(index + 1) % caseOrder.length])!;
  return { props: { project, full: index !== -1, next: { slug: next.slug, title: next.title } } };
}) satisfies GetStaticProps;

export default function ProjectPage({ project, full, next }: InferGetStaticPropsType<typeof getStaticProps>) {
  return <Layout title={`${project.title} — Rohan Kohli`} description={projectDetails[project.slug].summary} path={`/projects/${project.slug}/`}>
    <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/projects/">Projects</Link><span aria-hidden="true">/</span><span aria-current="page">{project.title}</span></nav>
    <ProjectArticle project={project} full={full} />
    <Link href={`/projects/${next.slug}/`} className="next-project" aria-label={`Next case study: ${next.title}`}>
      <div><p className="mono">Next case study</p><p className="next-title">{next.title}</p></div>
      <span className="next-arrow" aria-hidden="true">→</span>
    </Link>
  </Layout>;
}
