
import { useState, useRef } from "react";
import { Link } from "react-router-dom";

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
  UploadCloud,
  FileText,
  X,
  CheckCircle2,
  Send,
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

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  experience: "",
  position: "",
  linkedin: "",
  message: "",
  consent: false,
};

const CareersPage = () => {
  const [activeCategory, setActiveCategory] =
    useState("All Roles");

  const [searchQuery, setSearchQuery] = useState("");

  const [formData, setFormData] = useState(initialForm);

  const [resume, setResume] = useState(null);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

  const fileInputRef = useRef(null);
  const applicationRef = useRef(null);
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

  // HANDLE FORM INPUTS

  const handleChange = (event) => {
    const { name, value, type, checked } =
      event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setStatus({ type: "", message: "" });
  };

  // HANDLE RESUME UPLOAD

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const allowedExtensions = [
      "pdf",
      "doc",
      "docx",
    ];

    const extension = file.name
      .split(".")
      .pop()
      .toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setResume(null);
      event.target.value = "";

      setStatus({
        type: "error",
        message:
          "Please select a PDF, DOC, or DOCX file.",
      });

      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setResume(null);
      event.target.value = "";

      setStatus({
        type: "error",
        message:
          "Your resume must be smaller than 5 MB.",
      });

      return;
    }

    setResume(file);
    setStatus({ type: "", message: "" });
  };

  const removeResume = () => {
    setResume(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // APPLY FOR A SPECIFIC JOB

  const applyForJob = (jobTitle) => {
    setFormData((previous) => ({
      ...previous,
      position: jobTitle,
    }));

    setStatus({ type: "", message: "" });

    applicationRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // FORM SUBMISSION

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!resume) {
      setStatus({
        type: "error",
        message:
          "Please select your resume before continuing.",
      });

      return;
    }

    if (!formData.consent) {
      setStatus({
        type: "error",
        message:
          "Please confirm your consent before continuing.",
      });

      return;
    }

    // Prepare data for future backend integration

    const applicationData = new FormData();

    Object.entries(formData).forEach(
      ([key, value]) => {
        applicationData.append(key, String(value));
      }
    );

    applicationData.append("resume", resume);

    // Backend integration will be added later.
    // No personal information is transmitted yet.

    setStatus({
      type: "info",
      message:
        "Your application details are ready. Online submission is not yet available, so your application has not been sent.",
    });
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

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
                    onClick={() => applyForJob(job.title)}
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
                    applyForJob("General Application");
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

      {/* APPLICATION FORM */}

      <section
        id="apply"
        ref={applicationRef}
        className="scroll-mt-24 bg-slate-50 py-24 lg:py-28"
      >

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr]">

            {/* LEFT CONTENT */}

            <div>

              <SectionHeading
                eyebrow="Join Our Talent Network"
                title={
                  <>
                    Take the Next Step
                    <span className="block text-blue-600">
                      in Your Career.
                    </span>
                  </>
                }
                description="Share your professional background, skills, and career interests with us."
              />

              <p className="mt-6 text-base leading-8 text-slate-600">
                Whether you are a fresher, an experienced
                professional, or exploring a new career
                direction, we welcome your interest in
                future opportunities.
              </p>

              <div className="mt-8 space-y-4">

                {[
                  "Software Development",
                  "Artificial Intelligence & Data",
                  "Healthcare Opportunities",
                  "IT Staffing & Recruitment",
                  "Business Operations",
                  "Internships & Graduate Opportunities",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4"
                  >

                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-blue-600"
                    />

                    <span className="text-sm font-semibold text-slate-700">
                      {item}
                    </span>

                  </div>
                ))}

              </div>

            </div>

            {/* APPLICATION FORM CARD */}

            <div className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-10">

              <h3 className="text-2xl font-bold text-slate-950">
                Career Application
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Complete the form below and attach
                your latest resume.
              </p>

              <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                Online submission is not yet enabled.
                This form is currently a preview.
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-8 space-y-6"
              >

                <div className="grid gap-5 sm:grid-cols-2">

                  {/* FULL NAME */}

                  <div>
                    <label
                      htmlFor="fullName"
                      className={labelClass}
                    >
                      Full Name *
                    </label>

                    <input
                      id="fullName"
                      type="text"
                      name="fullName"
                      autoComplete="name"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>

                  {/* EMAIL */}

                  <div>
                    <label
                      htmlFor="email"
                      className={labelClass}
                    >
                      Email Address *
                    </label>

                    <input
                      id="email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputClass}
                    />
                  </div>

                  {/* PHONE */}

                  <div>
                    <label
                      htmlFor="phone"
                      className={labelClass}
                    >
                      Phone Number *
                    </label>

                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className={inputClass}
                    />
                  </div>

                  {/* LOCATION */}

                  <div>
                    <label
                      htmlFor="location"
                      className={labelClass}
                    >
                      Current Location *
                    </label>

                    <input
                      id="location"
                      type="text"
                      name="location"
                      required
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City, Country"
                      className={inputClass}
                    />
                  </div>

                  {/* EXPERIENCE */}

                  <div>
                    <label
                      htmlFor="experience"
                      className={labelClass}
                    >
                      Work Experience *
                    </label>

                    <select
                      id="experience"
                      name="experience"
                      required
                      value={formData.experience}
                      onChange={handleChange}
                      className={inputClass}
                    >
                      <option value="">
                        Select experience
                      </option>

                      <option>Fresher</option>
                      <option>Less than 1 Year</option>
                      <option>1-3 Years</option>
                      <option>3-5 Years</option>
                      <option>5-10 Years</option>
                      <option>10+ Years</option>

                    </select>
                  </div>

                  {/* POSITION */}

                  <div>
                    <label
                      htmlFor="position"
                      className={labelClass}
                    >
                      Area of Interest *
                    </label>

                    <select
                      id="position"
                      name="position"
                      required
                      value={formData.position}
                      onChange={handleChange}
                      className={inputClass}
                    >

                      <option value="">
                        Select area of interest
                      </option>

                      {[
                        ...new Set([
                          "Software Development",
                          "AI Engineering",
                          "App Development",
                          "Cloud & DevOps",
                          "Healthcare Staffing",
                          "IT Staffing",
                          "Talent Acquisition",
                          "Technology Consulting",
                          "Business Operations",
                          "Internship",
                          "General Application",
                          ...jobs.map((job) => job.title),
                        ]),
                      ].map((position) => (
                        <option
                          key={position}
                          value={position}
                        >
                          {position}
                        </option>
                      ))}

                    </select>
                  </div>

                </div>

                {/* LINKEDIN PROFILE */}

                <div>
                  <label
                    htmlFor="linkedin"
                    className={labelClass}
                  >
                    LinkedIn Profile (Optional)
                  </label>

                  <input
                    id="linkedin"
                    type="url"
                    name="linkedin"
                    value={formData.linkedin}
                    onChange={handleChange}
                    placeholder="https://linkedin.com/in/your-profile"
                    className={inputClass}
                  />
                </div>

                {/* ADDITIONAL MESSAGE */}

                <div>
                  <label
                    htmlFor="message"
                    className={labelClass}
                  >
                    Tell Us About Yourself (Optional)
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    maxLength={2000}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your skills, experience, and career goals..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                {/* RESUME UPLOAD */}

                <div>

                  <label
                    htmlFor="resume"
                    className={labelClass}
                  >
                    Upload Resume *
                  </label>

                  <input
                    id="resume"
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeChange}
                    className="hidden"
                  />

                  {!resume ? (
                    <button
                      type="button"
                      onClick={() =>
                        fileInputRef.current?.click()
                      }
                      className="flex w-full cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-9 text-center transition hover:border-blue-400 hover:bg-blue-50"
                    >

                      <UploadCloud
                        size={36}
                        className="text-blue-600"
                      />

                      <span className="mt-4 text-sm font-bold text-slate-800">
                        Click to upload your resume
                      </span>

                      <span className="mt-2 text-xs text-slate-500">
                        PDF, DOC or DOCX (Maximum 5 MB)
                      </span>

                    </button>
                  ) : (
                    <div className="flex items-center gap-4 rounded-2xl border border-blue-200 bg-blue-50 p-4">

                      <FileText
                        size={28}
                        className="shrink-0 text-blue-600"
                      />

                      <div className="min-w-0 flex-1">

                        <p className="truncate text-sm font-bold text-slate-800">
                          {resume.name}
                        </p>

                        <p className="mt-1 text-xs text-slate-500">
                          {(resume.size / 1024).toFixed(1)} KB
                        </p>

                      </div>

                      <button
                        type="button"
                        aria-label="Remove resume"
                        onClick={removeResume}
                        className="rounded-full p-2 text-slate-500 transition hover:bg-white hover:text-red-600"
                      >
                        <X size={20} />
                      </button>

                    </div>
                  )}

                </div>

                {/* CONSENT */}

                <label className="flex cursor-pointer items-start gap-3">

                  <input
                    type="checkbox"
                    name="consent"
                    required
                    checked={formData.consent}
                    onChange={handleChange}
                    className="mt-1 h-4 w-4 shrink-0 accent-blue-600"
                  />

                  <span className="text-xs leading-6 text-slate-600">
                    I consent to the processing of my
                    application information for recruitment
                    purposes in accordance with the{" "}
                    <Link
                      to="/privacy-policy"
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      Privacy Policy
                    </Link>.
                  </span>

                </label>

                {/* FORM STATUS */}

                {status.message && (
                  <div
                    role="status"
                    className={`rounded-xl border p-4 text-sm leading-6 ${
                      status.type === "error"
                        ? "border-red-200 bg-red-50 text-red-700"
                        : "border-blue-200 bg-blue-50 text-blue-700"
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
                >
                  Preview Application
                  <Send size={18} />
                </button>

                <p className="text-center text-xs leading-6 text-slate-400">
                  Fields marked with * are required.
                </p>

              </form>

            </div>

          </div>

        </div>

      </section>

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
