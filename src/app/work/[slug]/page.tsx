import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, GitBranch } from "lucide-react";
import { projects } from "@/data/projects";
import { CaseStudyInspector } from "@/components/CaseStudyInspector";
import { CtaBanner } from "@/components/CtaBanner";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return { title: project.name, description: project.overview };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const nextProject = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="bg-white py-16 dark:bg-black lg:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 hover:text-[#B84E00] dark:hover:text-[#EF6905] dark:text-neutral-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Our Work
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-[#B84E00] dark:text-[#EF6905]">
              {project.category}
            </span>
            <span className="font-mono text-xs text-neutral-500">
              {project.projectTypeLabel}
            </span>
          </div>

          <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white sm:text-5xl">
            {project.name}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
            {project.overview}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href={`/contact?service=${encodeURIComponent(project.category)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#EF6905] px-4 py-2.5 text-sm font-semibold text-neutral-950 hover:bg-[#d45b02]"
            >
              Build Similar Solution
              <ArrowRight className="h-4 w-4" />
            </Link>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-200 px-4 py-2.5 text-sm font-medium text-neutral-950 dark:border-neutral-800 dark:text-white"
              >
                <GitBranch className="h-4 w-4" />
                Repository
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-neutral-200 bg-neutral-50 py-16 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <CaseStudyInspector project={project} />

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-black">
                  <div className="font-mono text-xs uppercase tracking-wider text-[#B84E00] dark:text-[#EF6905]">
                    Business Problem
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-black">
                  <div className="font-mono text-xs uppercase tracking-wider text-[#B84E00] dark:text-[#EF6905]">
                    Our Solution
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-black">
                <div className="font-mono text-xs uppercase tracking-wider text-[#B84E00] dark:text-[#EF6905]">
                  Main Features
                </div>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-neutral-700 dark:text-neutral-300"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EF6905]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="space-y-6 lg:col-span-4">
              <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-black">
                <h2 className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                  Technologies Used
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-neutral-200 px-2.5 py-1 font-mono text-xs text-neutral-700 dark:border-neutral-800 dark:text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-black">
                <div className="font-mono text-xs uppercase tracking-wider text-neutral-500">
                  Next Case Study
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-neutral-950 dark:text-white">
                  {nextProject.name}
                </h3>
                <Link
                  href={`/work/${nextProject.slug}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#B84E00] dark:text-[#EF6905] hover:underline"
                >
                  View project
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
