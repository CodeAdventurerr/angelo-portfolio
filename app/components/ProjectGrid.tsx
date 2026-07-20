import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";

type Project = {
  title: string;
  preview: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string | null;
};

const projects: Project[] = [
  {
    title: "AI Proctored Examination System",
    preview: "/projects/ai-proctored-exam.gif",
    description:
      "An online assessment platform with real-time face tracking and behavior monitoring to support secure remote examinations.",
    tech: [
      "JavaScript",
      "MediaPipe FaceMesh",
      "TensorFlow.js",
      "Firebase",
    ],
    githubUrl: "https://github.com/CodeAdventurerr/Proctored-Exam",
    liveUrl: null,
  },
  {
    title: "BG Eraser — AI Background Removal",
    preview: "/projects/bg-eraser.gif",
    description:
      "A local-first desktop tool for removing and replacing image backgrounds with multiple segmentation models and image-processing controls.",
    tech: ["Python", "CustomTkinter", "rembg", "U²-Net", "MODNet", "OpenCV"],
    githubUrl: "https://github.com/CodeAdventurerr/BG_Remover",
    liveUrl: null,
  },
  {
    title: "Roblox Wave Defense RPG",
    preview: "/projects/roblox-wave-defense.gif",
    description:
      "A multiplayer survival RPG built around modular enemy behavior, combat systems, progression, and maintainable game architecture.",
    tech: ["Roblox Studio", "Luau", "Rojo", "Git"],
    githubUrl: "https://github.com/CodeAdventurerr/wave-defense-rpg",
    liveUrl: null,
  },
];

export default function ProjectGrid() {
  return (
    <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <article
          key={project.title}
          className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl focus-within:ring-2 focus-within:ring-zinc-900 focus-within:ring-offset-4 dark:border-zinc-800 dark:bg-zinc-950 dark:focus-within:ring-white dark:focus-within:ring-offset-black motion-reduce:transform-none motion-reduce:transition-none"
        >
          <div className="relative aspect-video w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900">
            <Image
              src={project.preview}
              alt={`${project.title} interface preview`}
              fill
              unoptimized
              loading="lazy"
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
              className="object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
              {project.title}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>

            <ul aria-label={`${project.title} technology stack`} className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((technology) => (
                <li
                  key={technology}
                  className="rounded-full border border-zinc-200 px-3 py-1 text-xs text-zinc-600 dark:border-zinc-700 dark:text-zinc-300"
                >
                  {technology}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} source code on GitHub`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:bg-white dark:text-black dark:hover:bg-zinc-200 dark:focus-visible:outline-white"
              >
                <SiGithub className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open the ${project.title} live demo`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-900 dark:focus-visible:outline-white"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Live Demo
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  title="A public live demo has not been published yet"
                  className="inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-400 dark:border-zinc-800 dark:text-zinc-600"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  Demo unavailable
                </span>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
