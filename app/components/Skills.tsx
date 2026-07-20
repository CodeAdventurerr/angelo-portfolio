import Github from "./Github";
const skillGroups = [
  {
    title: "Languages",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "HTML", "CSS", "Luau"],
  },
  {
    title: "Web & UI",
    skills: ["React", "Next.js", "Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Data & Cloud",
    skills: ["Firebase", "MySQL", "Docker", "AWS", "Azure"],
  },
  {
    title: "Engineering Tools",
    skills: ["Git", "GitHub", "Rojo", "VS Code", "OpenCV"],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="
      scroll-mt-24
      py-20
      "
    >

      <div
        className="
        mx-auto
        max-w-4xl
        px-6
        "
      >


      <div className="mb-10 text-center">

          <h2
            className="
            text-3xl
            font-bold
            text-zinc-900
            dark:text-white
            md:text-4xl
            "
          >
            Skills
          </h2>


          <p
            className="
            mx-auto
            mt-3
            max-w-xl
            text-zinc-600
            dark:text-zinc-400
            "
          >
            Technologies and tools I use to build applications,
            software projects, and explore new technologies.
          </p>

        </div>



        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <h3 className="font-semibold text-zinc-950 dark:text-white">
                {group.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full bg-zinc-100 px-3 py-1.5 text-sm text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div>
          <Github />
        </div>



      </div>

    </section>
  );
}
