
import {
  ArrowUpRight,
  ClipboardList,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";

const ExternalFormCTA = ({
  id,
  eyebrow,
  title,
  highlight,
  description,
  buttonText,
  formUrl,
  features = [],
  icon: Icon = ClipboardList,
}) => {
  return (
    <section
      id={id}
      className="scroll-mt-28 bg-slate-50 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="relative overflow-hidden rounded-[32px] bg-[#07152f]">

          {/* Background Effects */}

          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-[100px]" />

          <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-cyan-500/10 blur-[100px]" />

          <div className="relative grid items-center gap-12 p-8 sm:p-12 lg:grid-cols-2 lg:p-16">

            {/* Left Content */}

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-300">

                <Icon size={16} />

                {eyebrow}

              </div>

              <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">

                {title}

                <span className="mt-2 block text-blue-400">
                  {highlight}
                </span>

              </h2>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">

                {description}

              </p>

              {formUrl ? (
                <a
                  href={formUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500"
                >

                  {buttonText}

                  <ArrowUpRight
                    size={20}
                    className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                  />

                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="mt-8 cursor-not-allowed rounded-full bg-slate-700 px-8 py-4 text-sm font-bold text-slate-300"
                >

                  Form Coming Soon

                </button>
              )}

              {formUrl && (
                <p className="mt-4 text-xs text-slate-400">

                  Opens Google Forms in a new tab.

                </p>
              )}

            </div>

            {/* Right Information Card */}

            <div className="rounded-[24px] border border-white/10 bg-white/5 p-7 backdrop-blur-sm sm:p-9">

              <div className="inline-flex rounded-2xl bg-blue-500/15 p-4 text-blue-300">

                <Icon size={32} />

              </div>

              <h3 className="mt-6 text-2xl font-bold text-white">

                What You'll Need

              </h3>

              <div className="mt-6 space-y-5">

                {features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-3"
                  >

                    <CheckCircle2
                      size={20}
                      className="mt-0.5 shrink-0 text-blue-400"
                    />

                    <p className="text-sm leading-6 text-slate-300">

                      {feature}

                    </p>

                  </div>
                ))}

              </div>

              <div className="mt-8 flex items-start gap-3 border-t border-white/10 pt-6">

                <ShieldCheck
                  size={23}
                  className="shrink-0 text-blue-300"
                />

                <p className="text-xs leading-6 text-slate-400">

                  Your submission will be handled through
                  Google Forms. Please review the privacy
                  information before submitting your details.

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default ExternalFormCTA;
