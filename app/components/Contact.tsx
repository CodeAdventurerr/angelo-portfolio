import { Mail } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";

export default function Contact() {
  return (
    <section
      id="contact"
      className="
      scroll-mt-32
      py-32
      "
    >
      <div
        className="
        mx-auto
        max-w-4xl
        px-6
        text-center
        "
      >
        <h2 className="text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl dark:text-white">
          Let&apos;s build something useful.
        </h2>

        <p
          className="
          mx-auto
          mt-6
          max-w-xl
          leading-relaxed
          text-zinc-600
          dark:text-zinc-400
          "
        >
          I&apos;m open to software engineering opportunities and collaborations
          involving web platforms, applied AI, cloud systems, and practical
          products that solve real problems.
        </p>

        <div
          className="
          mt-10
          flex
          flex-wrap
          justify-center
          gap-4
          "
        >
          <a
            href="mailto:angelolantican@gmail.com"
            className="
            rounded-full
            bg-black
            px-6
            py-3
            text-sm
            font-medium
            text-white
            transition-all
            hover:scale-105
            hover:bg-zinc-800

            dark:bg-white
            dark:text-black
            dark:hover:bg-zinc-200

            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-zinc-900
            dark:focus-visible:outline-white
            "
          >
            <Mail className="mr-2 inline h-4 w-4" aria-hidden="true" />
            Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/angelo-lantican-312110334"
            target="_blank"
            rel="noreferrer"
            className="
            rounded-full
            border
            border-zinc-300
            px-6
            py-3
            text-sm
            font-medium
            text-zinc-900
            transition-all
            hover:scale-105
            hover:bg-zinc-100

            dark:border-zinc-700
            dark:text-white
            dark:hover:bg-zinc-900

            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-zinc-900
            dark:focus-visible:outline-white
            "
          >
            <FaLinkedinIn className="mr-2 inline h-4 w-4" aria-hidden="true" />
            LinkedIn
          </a>

          <a
            href="https://github.com/CodeAdventurerr"
            target="_blank"
            rel="noreferrer"
            className="
            rounded-full
            border
            border-zinc-300
            px-6
            py-3
            text-sm
            font-medium
            text-zinc-900
            transition-all
            hover:scale-105
            hover:bg-zinc-100

            dark:border-zinc-700
            dark:text-white
            dark:hover:bg-zinc-900

            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-zinc-900
            dark:focus-visible:outline-white
            "
          >
            <SiGithub className="mr-2 inline h-4 w-4" aria-hidden="true" />
            Visit GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
