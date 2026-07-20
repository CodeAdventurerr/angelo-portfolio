import { CalendarDays, ExternalLink } from "lucide-react";

const ARTICLE_URL =
  "https://malaya.com.ph/business/marketing-board/ragu-is-here-and-its-stirring-up-the-flavor-game-in-the-philippines/";

export default function SideQuest() {
  return (
    <section id="beyond-code" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold tracking-[0.2em] text-zinc-500 uppercase dark:text-zinc-400">
            Side Quest
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl dark:text-white">
            Beyond Code
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">
            Experiences that strengthened my communication, teamwork, and
            confidence outside software development.
          </p>
        </div>

        <article className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h3 className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                Brand Ambassador — RAGÚ Philippines
              </h3>
              <p className="mt-3 max-w-2xl leading-7 text-zinc-600 dark:text-zinc-400">
                Represented RAGÚ during a promotional brand activation,
                developing practical experience in customer engagement, product
                communication, and public-facing teamwork. Appeared in Malaya
                Business Insight&apos;s coverage of RAGÚ&apos;s Philippine launch.
              </p>
            </div>

            <p className="flex shrink-0 items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-300">
              <CalendarDays className="h-4 w-4" aria-hidden="true" />
              December 2024
            </p>
          </div>

          <a
            href={ARTICLE_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 dark:border-zinc-700 dark:text-white dark:hover:bg-zinc-900 dark:focus-visible:outline-white"
          >
            View media coverage
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}
