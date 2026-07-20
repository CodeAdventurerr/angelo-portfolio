export default function NavLinks({
  direction = "horizontal",
  onNavigate,
}: {
  direction?: "horizontal" | "vertical";
  onNavigate?: () => void;
}) {
  const links = [
    {
      name: "Home",
      href: "#home",
    },
    {
      name: "About",
      href: "#about",
    },
    {
      name: "Projects",
      href: "#projects",
    },
    {
      name: "Skills",
      href: "#skills",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];

  return (
    <div
      className={`flex ${
        direction === "vertical"
          ? "w-full flex-col items-stretch gap-1"
          : "items-center gap-6"
      }`}
    >
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          onClick={onNavigate}
          className="
          inline-flex
          min-h-11
          items-center
          rounded-lg
          px-3
          py-3
          text-xs
          font-medium
          uppercase
          tracking-widest

          text-zinc-900
          dark:text-neutral-400

          transition
          duration-300

          hover:text-black
          dark:hover:text-white

          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-zinc-900
          dark:focus-visible:outline-white
          "
        >
          {link.name}
        </a>
      ))}
    </div>
  );
}
