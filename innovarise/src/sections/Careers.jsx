
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  Users,
  TrendingUp,
  GraduationCap,
  Lightbulb,
  BriefcaseBusiness,
} from "lucide-react";

const highlights = [
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Grow your professional capabilities.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description: "Explore new skills and technologies.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Connect with talented professionals.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Bring meaningful ideas to life.",
  },
];

const Careers = () => {
  return (
    <section
      id="careers"
      className="bg-slate-50 py-24 lg:py-28"
    >

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="relative isolate overflow-hidden rounded-[36px] bg-[#07152f] p-8 text-white sm:p-12 lg:p-16">

          {/* BACKGROUND EFFECTS */}

          <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[450px] w-[450px] rounded-full bg-blue-600/30 blur-[100px]" />

          <div className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[100px]" />

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* LEFT CONTENT */}

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-300">

                <BriefcaseBusiness size={15} />

                Careers at InnovaRise

              </div>

              <h2 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">

                Your Talent.
                <span className="mt-2 block text-blue-300">
                  Your Future.
                </span>

              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
                Discover meaningful opportunities, develop
                your professional capabilities, and take
                the next step in your career journey.
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-400">
                We welcome passionate individuals who
                believe in innovation, collaboration,
                continuous learning, and professional growth.
              </p>

              {/* CTA BUTTONS */}

              <div className="mt-9 flex flex-wrap gap-4">

                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
                >
                  Explore Careers
                  <ArrowUpRight size={18} />
                </Link>

                <Link
                  to="/careers#apply"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Join Talent Network
                  <ArrowRight size={18} />
                </Link>

              </div>

            </div>

            {/* RIGHT CARDS */}

            <div className="grid gap-4 sm:grid-cols-2">

              {highlights.map((highlight) => {
                const Icon = highlight.icon;

                return (
                  <Link
                    key={highlight.title}
                    to="/careers"
                    className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/10"
                  >

                    <div className="inline-flex rounded-2xl bg-blue-500/15 p-4 text-blue-300 transition group-hover:bg-blue-600 group-hover:text-white">

                      <Icon
                        size={27}
                        strokeWidth={1.8}
                      />

                    </div>

                    <h3 className="mt-5 text-lg font-bold">
                      {highlight.title}
                    </h3>

                    <p className="mt-3 text-sm leading-6 text-slate-400">
                      {highlight.description}
                    </p>

                  </Link>
                );
              })}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Careers;
