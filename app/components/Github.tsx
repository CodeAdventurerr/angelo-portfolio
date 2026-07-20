import Image from "next/image";

export default function Github() {
  return (
    <section
      id="github"
      className="
      max-w-6xl mx-auto
      px-6
      py-8
      "
    >

      {/* Contribution Graph */}
      <div className="flex justify-center">
        <div
          className="
          rounded-3xl
          border
          border-zinc-200
          dark:border-zinc-800
          p-6
          "
        >
          <Image
            src="https://ghchart.rshah.org/CodeAdventurerr"
            alt="GitHub contribution graph"
            width={500}
            height={80}
            className="
            h-auto
            w-full
            max-w-full
            "
          />
        </div>
      </div>


      {/* GitHub Button */}
      <div className="mt-12 flex justify-center">
        <a
          href="https://github.com/CodeAdventurerr"
          target="_blank"
          rel="noreferrer"
          className="
          rounded-full
          bg-zinc-900
          text-white
          px-6
          py-3
          text-sm
          hover:bg-zinc-700
          transition
          dark:bg-white
          dark:text-black
          dark:hover:bg-zinc-200
          "
        >
          Visit GitHub Profile
        </a>
      </div>

    </section>
  );
}
