
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import technologies from "../data/technologies";

const Technology = () => {
  const featuredTechnologies = technologies.slice(0, 6);

  return (
    <section
      id="technology"
      className="relative isolate overflow-hidden bg-[#07152f] py-24 text-white lg:py-28"
    >

      {/* BACKGROUND GLOW */}

      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* SECTION HEADING */}

        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">

          <div className="max-w-3xl">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
              Technology Expertise
            </p>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Modern Technologies.
              <span className="mt-2 block text-blue-300">
                Future-Ready Solutions.
              </span>
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
              We bring together modern technologies and
              specialized expertise to support software
              development, digital transformation, and
              evolving business requirements.
            </p>

          </div>

          <Link
            to="/technology"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-blue-300 transition hover:text-white"
          >
            View All Technologies
            <ArrowUpRight
              size={19}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>

        </div>

        {/* FEATURED TECHNOLOGIES */}

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {featuredTechnologies.map((technology) => {
            const Icon = technology.icon;

            return (
              <Link
                key={technology.id}
                to="/technology"
                className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/5 p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/10"
              >

                <div className="flex items-center justify-between">

                  <div className="inline-flex rounded-2xl bg-blue-500/15 p-4 text-blue-300 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={28} strokeWidth={1.8} />
                  </div>

                  <ArrowUpRight
                    size={21}
                    className="text-slate-500 transition group-hover:text-blue-300"
                  />

                </div>

                <h3 className="mt-7 text-xl font-bold">
                  {technology.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {technology.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">

                  {technology.tools
                    .slice(0, 4)
                    .map((tool) => (
                      <span
                        key={tool}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-slate-300"
                      >
                        {tool}
                      </span>
                    ))}

                </div>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-400 transition-all duration-500 group-hover:w-full" />

              </Link>
            );
          })}

        </div>

        {/* BOTTOM CTA */}

        <div className="mt-12 text-center">

          <Link
            to="/technology"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:border-blue-500 hover:bg-blue-600"
          >
            Explore Our Complete Technology Stack
            <ArrowUpRight size={18} />
          </Link>

        </div>

      </div>
    </section>
  );
};

export default Technology;
