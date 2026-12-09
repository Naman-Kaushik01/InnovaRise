
import { Link } from "react-router-dom";

import {
  Home,
  ArrowLeft,
  ArrowUpRight,
  Search,
  Compass,
  BriefcaseBusiness,
  MessageSquare,
  Layers,
} from "lucide-react";

const helpfulLinks = [
  {
    icon: Home,
    title: "Homepage",
    description: "Discover InnovaRise Technology.",
    path: "/",
  },
  {
    icon: Layers,
    title: "Our Services",
    description: "Explore our technology and staffing solutions.",
    path: "/services",
  },
  {
    icon: BriefcaseBusiness,
    title: "Careers",
    description: "Explore career opportunities with us.",
    path: "/careers",
  },
  {
    icon: MessageSquare,
    title: "Contact Us",
    description: "Connect with our team for assistance.",
    path: "/contact",
  },
];

const NotFound = () => {
  return (
    <>
      {/* ERROR HERO SECTION */}

      <section className="relative overflow-hidden bg-[#07152f]">

        {/* Background Effects */}

        <div className="pointer-events-none absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-blue-600/15 blur-[140px]" />

        <div className="pointer-events-none absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[140px]" />

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />

        {/* Main Content */}

        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center sm:py-28 lg:px-8 lg:py-32">

          {/* Error Badge */}

          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-blue-300">

            <Compass size={15} />

            Page Not Found

          </div>

          {/* Error Number */}

          <div className="relative mx-auto mt-8 w-fit">

            <h1 className="select-none bg-gradient-to-b from-white via-blue-200 to-blue-600 bg-clip-text text-[110px] font-black leading-none tracking-tighter text-transparent sm:text-[180px] lg:text-[220px]">

              404

            </h1>

          </div>

          {/* Error Message */}

          <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">

            Looks Like You've

            <span className="block text-blue-400">
              Lost Your Way.
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">

            The page you're looking for may have been
            moved, removed, or is temporarily unavailable.
            Let's help you find your way back.

          </p>

          {/* Action Buttons */}

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <Link
              to="/"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500 sm:w-auto"
            >

              <Home size={19} />

              Back to Homepage

              <ArrowUpRight
                size={17}
                className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />

            </Link>

            <Link
              to="/services"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-bold text-white transition hover:border-blue-400 hover:bg-white/10 sm:w-auto"
            >

              <Search size={18} />

              Explore Our Services

            </Link>

          </div>

          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >

            Need assistance? Contact our team

            <ArrowUpRight size={15} />

          </Link>

        </div>

      </section>

      {/* HELPFUL LINKS SECTION */}

      <section className="bg-slate-50 py-20 lg:py-24">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          {/* Section Heading */}

          <div className="mx-auto max-w-2xl text-center">

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">

              Continue Exploring

            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">

              Find What You're Looking For

            </h2>

            <p className="mt-4 text-base leading-7 text-slate-500">

              Explore some of the most useful pages
              on our website.

            </p>

          </div>

          {/* Navigation Cards */}

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {helpfulLinks.map((item) => {

              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group rounded-[24px] border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
                >

                  <div className="flex items-start justify-between">

                    <div className="rounded-2xl bg-blue-50 p-4 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">

                      <Icon size={26} />

                    </div>

                    <ArrowUpRight
                      size={21}
                      className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                    />

                  </div>

                  <h3 className="mt-6 text-lg font-bold text-slate-900">

                    {item.title}

                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">

                    {item.description}

                  </p>

                  <span className="mt-5 inline-block text-sm font-semibold text-blue-600">

                    Visit Page

                  </span>

                </Link>
              );
            })}

          </div>

          {/* Bottom Navigation */}

          <div className="mt-12 text-center">

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
            >

              <ArrowLeft size={17} />

              Return to Homepage

            </Link>

          </div>

        </div>

      </section>
    </>
  );
};

export default NotFound;
