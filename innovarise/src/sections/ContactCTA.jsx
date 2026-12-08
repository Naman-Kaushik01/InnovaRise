
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
} from "lucide-react";

import services from "../data/services";

const ContactCTA = () => {
  return (
    <section
      id="contact"
      className="bg-white py-24 lg:py-28"
    >

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="relative isolate overflow-hidden rounded-[36px] bg-[#07152f] p-8 text-white sm:p-12 lg:p-16">

          {/* BACKGROUND EFFECTS */}

          <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/30 blur-[110px]" />

          <div className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[100px]" />

          <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">

            {/* LEFT CONTENT */}

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-300">

                <MessageSquare size={15} />

                Let's Connect

              </div>

              <h2 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">

                Ready to Transform

                <span className="mt-2 block text-blue-300">
                  Your Business?
                </span>

              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">

                Whether you need skilled professionals,
                innovative software solutions, or strategic
                technology guidance, InnovaRise Technology
                is here to help you move forward.

              </p>

              <div className="mt-9 flex flex-wrap gap-4">

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-500"
                >

                  Contact Our Team

                  <ArrowUpRight size={18} />

                </Link>

                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                >

                  Explore Services

                  <ArrowRight size={18} />

                </Link>

              </div>

            </div>

            {/* RIGHT CONTENT */}

            <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8">

              <h3 className="text-xl font-bold">
                Let's Discuss Your Requirements
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">

                Explore our comprehensive range of
                technology and workforce solutions.

              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">

                {services.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-blue-400/40 hover:bg-white/10"
                  >

                    <CheckCircle2
                      size={18}
                      className="shrink-0 text-blue-300"
                    />

                    <span className="text-xs font-medium leading-5 text-slate-200">
                      {service.title}
                    </span>

                  </Link>
                ))}

              </div>

              <Link
                to="/contact#enquiry"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#07152f] transition hover:bg-blue-50"
              >

                Start a Conversation

                <ArrowUpRight size={18} />

              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ContactCTA;
