"use client";

import ParticleProfile from "@/components/ParticleProfile";
import { motion, useReducedMotion } from "framer-motion";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[calc(100svh-6rem)] overflow-hidden"
    >
      {/* Background Fade */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-white dark:to-black" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-6rem)] max-w-7xl items-center px-5 py-12 sm:px-8 lg:px-12">
        <div
          className="
            grid
            w-full
            items-center
            gap-10
            lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]
            lg:gap-16
          "
        >
          {/* LEFT */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex justify-center"
          >
            <div className="aspect-square w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-[32rem]">
              <ParticleProfile />
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, delay: reduceMotion ? 0 : 0.08, ease: "easeOut" }}
            className="
              flex
              flex-col
              justify-center
              text-center
              lg:text-left
            "
          >
            <h1
              className="
                text-5xl
                font-bold
                leading-[0.9]
                tracking-[-0.05em]
                text-zinc-900
                dark:text-white

                md:text-6xl
                lg:text-7xl
              "
            >
              Angelo
              <br />
              Lantican
            </h1>

            <h2
              className="
                mt-6
                text-xl
                font-medium
                text-zinc-500
                dark:text-zinc-400

                md:text-2xl
              "
            >
              Computer Science Student &middot; Aspiring Software Developer
            </h2>

            <p
              className="
                mt-8
                max-w-[470px]
                text-base
                leading-8
                text-zinc-600
                dark:text-zinc-400
              "
            >
              I build web applications, AI-powered tools, and cloud-focused
              projects while developing strong foundations in software design,
              practical problem-solving, and maintainable code.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4 lg:justify-start">
              <a
                href="#projects"
                className="
                  rounded-full
                  bg-zinc-900
                  px-7
                  py-3
                  text-sm
                  font-medium
                  text-white
                  transition
                  hover:bg-zinc-700
                  dark:bg-white
                  dark:text-black
                "
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="
                  rounded-full
                  border
                  border-zinc-300
                  px-7
                  py-3
                  text-sm
                  font-medium
                  transition
                  hover:bg-zinc-100
                  dark:border-zinc-700
                  dark:hover:bg-zinc-900
                "
              >
                Contact Me
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
