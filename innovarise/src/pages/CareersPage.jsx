
import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import ExternalFormCTA from "../components/ExternalFormCTA";
import company from "../data/company";

import {
  ArrowUpRight,
  ArrowRight,
  BriefcaseBusiness,
  MapPin,
  Clock,
  Search,
  Users,
  GraduationCap,
  TrendingUp,
  Lightbulb,
  Globe,
  HeartHandshake,
  X,
  CheckCircle2,
} from "lucide-react";

import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";

import jobs, { jobCategories } from "../data/jobs";

const benefits = [
  {
    icon: TrendingUp,
    title: "Career Growth",
    description:
      "Explore opportunities to develop your professional capabilities and take the next step in your career.",
  },
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Embrace new technologies, develop relevant skills, and stay curious in an evolving professional landscape.",
  },
  {
    icon: Users,
    title: "Collaborative Environment",
    description:
      "Work alongside professionals who value teamwork, communication, and shared success.",
  },
  {
    icon: Lightbulb,
    title: "Innovation & Creativity",
    description:
      "Bring fresh ideas, explore new possibilities, and contribute to meaningful technology solutions.",
  },
  {
    icon: Globe,
    title: "Diverse Opportunities",
    description:
      "Explore professional opportunities across technology, healthcare, recruitment, and business operations.",
  },
  {
    icon: HeartHandshake,
    title: "Supportive Culture",
    description:
      "Be part of a professional environment that values respect, collaboration, and individual contributions.",
  },
];

const hiringProcess = [
  {
    number: "01",
    title: "Submit Application",
    description:
      "Share your resume, professional background, and area of interest with our recruitment team.",
  },
  {
    number: "02",
    title: "Profile Screening",
    description:
      "Your profile is reviewed based on qualifications, skills, experience, and relevant opportunities.",
  },
  {
    number: "03",
    title: "Interview Process",
    description:
      "Participate in relevant discussions and assessments based on the requirements of the role.",
  },
  {
    number: "04",
    title: "Selection & Onboarding",
    description:
      "Successful candidates receive further information about selection and onboarding requirements.",
  },
];

const CareersPage = () => {
  const [activeCategory, setActiveCategory] =
    useState("All Roles");

  const [searchQuery, setSearchQuery] = useState("");

  const jobsRef = useRef(null);

  // FILTER JOB OPENINGS

  const filteredJobs = jobs.filter((job) => {
    const query = searchQuery.trim().toLowerCase();

    const matchesCategory =
      activeCategory === "All Roles" ||
      job.category === activeCategory;

    const matchesSearch = [
      job.title,
      job.location,
      job.category,
      job.description,
      ...(job.skills || []),
    ]
      .join(" ")
      .toLowerCase()
      .includes(query);

    return matchesCategory && matchesSearch;
  });

  const applyForJob = () => {
    const formUrl = company.forms?.careerApplication;
    if (formUrl) {
      window.open(formUrl, "_blank", "noopener,noreferrer");
    } else {
      document.getElementById("apply")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <>
      {/* PAGE HERO */}

      <PageHero
        eyebrow="Careers at InnovaRise"
        title="Your Talent. Your Ambition."
        highlight="Your Future."
        description="Discover meaningful opportunities, embrace innovation, and take the next step in your professional journey with InnovaRise Technology."
        breadcrumbs={[
          { label: "Careers" },
        ]}
        ctaText="Explore Opportunities"
        ctaLink="/careers#job-openings"
      />

      {/* CAREERS OVERVIEW */}

      <section className="bg-white py-24 lg:py-28">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid items-center gap-14 lg:grid-cols-2">

            <div>

              <SectionHeading
                eyebrow="Life at InnovaRise"
                title={
                  <>
                    Grow With Purpose.
                    <span className="block text-blue-600">
                      Work With Passion.
                    </span>
                  </>
                }
              />

              <div className="mt-7 space-y-5 text-base leading-8 text-slate-600">

                <p>
                  At InnovaRise Technology, we believe
                  talented individuals are the foundation
                  of innovation and business success.
                </p>

                <p>
                  Our vision is to create opportunities
                  for professionals who are passionate
                  about technology, learning, collaboration,
                  and making meaningful contributions.
                </p>

                <p>
                  Whether you are beginning your career
                  or looking for your next professional
                  opportunity, we welcome individuals
                  who bring curiosity, dedication, and
                  a willingness to grow.
                </p>

              </div>

              <button
                type="button"
                onClick={() =>
                  jobsRef.current?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Discover Career Opportunities
                <ArrowUpRight size={18} />
              </button>

            </div>

            {/* CAREER VISUAL CARD */}

            <div className="relative isolate overflow-hidden rounded-[32px] bg-[#07152f] p-8 text-white sm:p-10">

              <div className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-blue-600/30 blur-[100px]" />

              <div className="inline-flex rounded-2xl bg-blue-500/15 p-5 text-blue-300">
                <Users size={38} strokeWidth={1.7} />
              </div>

              <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
                People. Purpose. Progress.
              </p>

              <h3 className="mt-4 text-3xl font-bold leading-tight">
                Great Careers Begin
                <span className="block text-blue-300">
                  With Great Opportunities.
                </span>
              </h3>

              <div className="mt-8 space-y-4">

                {[
                  "Opportunities for fresh graduates",
                  "Experienced professional opportunities",
                  "Technology and engineering roles",
                  "Healthcare and recruitment opportunities",
                  "Professional learning and development",
                  "A collaborative and respectful culture",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-blue-300"
                    />

                    <span className="text-sm font-medium text-slate-200">
                      {item}
                    </span>
                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CAREER BENEFITS */}

      <section className="bg-slate-50 py-24 lg:py-28">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <SectionHeading
            eyebrow="Why InnovaRise"
            title="Build a Career That Matters."
            description="Our workplace vision focuses on professional development, innovation, collaboration, and meaningful opportunities."
            centered
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.title}
                  className="group relative overflow-hidden rounded-[26px] border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >

                  <div className="inline-flex rounded-2xl bg-blue-50 p-4 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={29} strokeWidth={1.8} />
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-slate-950">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {benefit.description}
                  </p>

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-600 transition-all duration-500 group-hover:w-full" />

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* JOB OPENINGS */}

      <section
        id="job-openings"
        ref={jobsRef}
        className="scroll-mt-24 bg-white py-24 lg:py-28"
      >

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <SectionHeading
            eyebrow="Career Opportunities"
            title="Find Your Next Opportunity."
            description="Explore available opportunities that align with your skills, interests, and professional aspirations."
            centered
          />

          {/* SEARCH BAR */}

          <div className="mx-auto mt-10 max-w-xl">

            <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">

              <Search
                size={21}
                className="shrink-0 text-slate-400"
              />

              <input
                type="search"
                aria-label="Search job openings"
                placeholder="Search job title, skills, location..."
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                className="w-full bg-transparent text-sm text-slate-800 outline-none"
              />

              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="text-slate-400 hover:text-slate-900"
                >
                  <X size={19} />
                </button>
              )}

            </div>

          </div>

          {/* JOB CATEGORY FILTERS */}

          <div className="mt-8 flex flex-wrap justify-center gap-3">

            {jobCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeCategory === category}
                onClick={() =>
                  setActiveCategory(category)
                }
                className={`cursor-pointer rounded-full border px-5 py-3 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                    : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {category}
              </button>
            ))}

          </div>

          <p
            aria-live="polite"
            className="mt-10 text-sm font-medium text-slate-500"
          >
            {filteredJobs.length} available opportunities
          </p>

          {/* JOB CARDS */}

          <div className="mt-6 grid gap-6 lg:grid-cols-2">

            {filteredJobs.map((job) => (
              <article
                key={job.id}
                className="group rounded-[26px] border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
              >

                <div className="flex items-start justify-between gap-4">

                  <div className="rounded-2xl bg-blue-50 p-4 text-blue-600">
                    <BriefcaseBusiness size={28} />
                  </div>

                  <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-600">
                    {job.category}
                  </span>

                </div>

                <h3 className="mt-6 text-2xl font-bold text-slate-950">
                  {job.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500">

                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-2">
                    <Clock size={16} />
                    {job.type}
                  </span>

                  <span className="flex items-center gap-2">
                    <BriefcaseBusiness size={16} />
                    {job.experience}
                  </span>

                </div>

                <p className="mt-5 text-sm leading-7 text-slate-600">
                  {job.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">

                  {job.skills?.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600"
                    >
                      {skill}
                    </span>
                  ))}

                </div>

                <div className="mt-7 border-t border-slate-100 pt-6">

                  <button
                    type="button"
                    onClick={() => applyForJob()}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                  >
                    Apply Now
                    <ArrowUpRight size={17} />
                  </button>

                </div>

              </article>
            ))}

          </div>

          {/* EMPTY JOB STATE */}

          {filteredJobs.length === 0 && (
            <div className="mt-8 rounded-[28px] border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-100 text-blue-600">
                <BriefcaseBusiness size={36} />
              </div>

              <h3 className="mt-7 text-2xl font-bold text-slate-900">
                {jobs.length === 0
                  ? "Future Opportunities Await."
                  : "No Matching Opportunities Found."}
              </h3>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600">
                {jobs.length === 0
                  ? "There are currently no published vacancies. You can express your interest in future opportunities through our talent network."
                  : "Try changing your search term or selecting another job category."}
              </p>

              <button
                type="button"
                onClick={() => {
                  if (jobs.length === 0) {
                    applyForJob();
                  } else {
                    setSearchQuery("");
                    setActiveCategory("All Roles");
                  }
                }}
                className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                {jobs.length === 0
                  ? "Join Our Talent Network"
                  : "View All Opportunities"}

                <ArrowRight size={18} />
              </button>

            </div>
          )}

        </div>

      </section>

      {/* HIRING PROCESS */}

      <section className="relative isolate overflow-hidden bg-[#07152f] py-24 text-white lg:py-28">

        <div className="absolute -right-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto max-w-3xl text-center">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
              Recruitment Process
            </p>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              Your Journey Starts Here.
            </h2>

            <p className="mt-6 text-base leading-8 text-slate-300">
              Our proposed recruitment process focuses on
              transparency, relevant evaluation, and
              professional communication.
            </p>

          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {hiringProcess.map((step) => (
              <article
                key={step.number}
                className="rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/10"
              >

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-xl font-bold text-white">
                  {step.number}
                </div>

                <h3 className="mt-7 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-400">
                  {step.description}
                </p>

              </article>
            ))}

          </div>

        </div>

      </section>

      {/* GOOGLE FORM APPLICATION */}
      <ExternalFormCTA
        id="apply"
        eyebrow="Career Application"
        title="Ready to Take the"
        highlight="Next Step in Your Career?"
        description="Share your professional background, skills, and career interests through our online career application form."
        buttonText="Apply Now"
        formUrl={company.forms?.careerApplication}
        icon={BriefcaseBusiness}
        features={[
          "Personal and contact information",
          "Educational qualifications",
          "Professional experience and technical skills",
          "Preferred job role",
          "Updated resume in PDF format",
        ]}
      />

      {/* BOTTOM CTA */}

      <section className="bg-white py-20">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="flex flex-col items-center justify-between gap-7 rounded-[30px] border border-blue-100 bg-blue-50 p-8 md:flex-row lg:p-12">

            <div>

              <h2 className="text-2xl font-bold text-slate-950">
                Have Questions About Careers?
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Connect with our team to learn more about
                career and recruitment opportunities.
              </p>

            </div>

            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Contact Our Team
              <ArrowUpRight size={18} />
            </Link>

          </div>

        </div>

      </section>

    </>
  );
};

export default CareersPage;
