// import { getProject, projects } from "@/lib/projects";
// import Link from "next/link";

// export const instant = false;

// export function generateStaticParams() {
//   return projects.map((p) => ({ slug: p.slug }));
// }

// export default async function ProjectPage({
//   params,
// }: PageProps<"/projects/[slug]">) {
//   const { slug } = await params;
//   const project = getProject(slug);

//   return (
//     <main className="p-8">
//       <h1 className="text-2xl font-bold">{project?.name}</h1>
//       <p className="mt-2">{project?.description}</p>
//       <Link href="/projects" className="underline">
//         Back to Projects
//       </Link>
//     </main>
//   );
// }
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProject, projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;

  await new Promise((resolve) => setTimeout(resolve, 2000));
  if (slug === "broken") {
    throw new Error("This project failed to load. Please try again later.");
  }

  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{project.name}</h1>
      <p className="mt-2">{project.description}</p>
      <FavoriteButton />
      <Link href="/projects" className="mt-4 inline-block underline">
        Back to projects
      </Link>
    </main>
  );
}
