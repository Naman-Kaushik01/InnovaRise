
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Database,
  LockKeyhole,
  Users,
  Mail,
  ArrowUpRight,
} from "lucide-react";

import PageHero from "../components/PageHero";
import company from "../data/company";

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      "InnovaRise Technology respects your privacy and recognizes the importance of protecting your personal information.",
      "This Privacy Policy explains how personal information may be collected, used, stored, and protected when you visit our website, communicate with us, or engage with our services.",
    ],
  },
  {
    id: "information-collection",
    title: "Information We Collect",
    paragraphs: [
      "Depending on your interaction with our website and services, we may collect the following information when the relevant collection features are enabled:",
    ],
    items: [
      "Full name, email address, and phone number.",
      "Company name and business contact information.",
      "Service requirements and business enquiries.",
      "Professional qualifications and employment history.",
      "Resumes, skills, and career application information.",
      "Technical information such as browser type and device information, where collected.",
    ],
  },
  {
    id: "information-usage",
    title: "How We Use Your Information",
    paragraphs: [
      "Personal information may be used for the following purposes:",
    ],
    items: [
      "Responding to business enquiries and communication requests.",
      "Providing technology, staffing, and consulting services.",
      "Evaluating employment applications and recruitment opportunities.",
      "Improving website functionality and user experience.",
      "Maintaining website security and preventing misuse.",
      "Meeting applicable legal and regulatory obligations.",
    ],
  },
  {
    id: "recruitment",
    title: "Recruitment and Career Applications",
    paragraphs: [
      "When recruitment submission features are enabled, applicants may provide personal and professional information for employment-related purposes.",
      "This information may be used to evaluate qualifications, communicate with applicants, and identify suitable employment opportunities.",
      "Applicants should avoid submitting unnecessary sensitive personal information through career application forms.",
    ],
  },
  {
    id: "information-sharing",
    title: "Information Sharing",
    paragraphs: [
      "Personal information may be shared where necessary for legitimate business, recruitment, service delivery, or legal purposes, subject to applicable requirements.",
    ],
    items: [
      "Authorized employees and recruitment professionals.",
      "Relevant clients and business partners for agreed service or recruitment purposes.",
      "Technology providers supporting website and business operations.",
      "Government or regulatory authorities when legally required.",
    ],
  },
  {
    id: "data-security",
    title: "Data Security",
    paragraphs: [
      "We aim to implement appropriate technical and organizational measures to protect personal information against unauthorized access, disclosure, alteration, or misuse.",
      "However, no method of electronic transmission or storage can be guaranteed to be completely secure.",
    ],
  },
  {
    id: "data-retention",
    title: "Data Retention",
    paragraphs: [
      "Personal information should be retained only for as long as necessary to fulfill the purposes for which it was collected, meet applicable legal requirements, or support legitimate business operations.",
    ],
  },
  {
    id: "cookies",
    title: "Cookies and Website Technologies",
    paragraphs: [
      "Our website or its hosting providers may use cookies and similar technologies to support website functionality, security, or performance.",
      "Where applicable, users may manage cookie preferences through their browser settings or available website controls.",
    ],
  },
  {
    id: "your-rights",
    title: "Your Privacy Rights",
    paragraphs: [
      "Depending on applicable data protection laws, individuals may have rights concerning their personal information.",
    ],
    items: [
      "Request access to personal information.",
      "Request correction of inaccurate information.",
      "Request deletion of personal information where applicable.",
      "Withdraw consent where processing relies on consent.",
      "Raise concerns regarding the handling of personal information.",
    ],
  },
  {
    id: "third-party-links",
    title: "Third-Party Websites",
    paragraphs: [
      "Our website may contain links to external websites. InnovaRise Technology is not responsible for the privacy practices or content of independently operated third-party websites.",
      "Users are encouraged to review the privacy policies of external websites before providing personal information.",
    ],
  },
  {
    id: "policy-updates",
    title: "Changes to This Privacy Policy",
    paragraphs: [
      "This Privacy Policy may be updated periodically to reflect changes in our services, website functionality, business practices, or applicable legal requirements.",
      "The latest version will be made available on this page.",
    ],
  },
];

const highlights = [
  {
    icon: ShieldCheck,
    title: "Privacy",
    description: "Respect for your personal information.",
  },
  {
    icon: Database,
    title: "Responsible Data Use",
    description: "Information used for relevant purposes.",
  },
  {
    icon: LockKeyhole,
    title: "Data Protection",
    description: "Appropriate information security measures.",
  },
  {
    icon: Users,
    title: "Transparency",
    description: "Clear information about our practices.",
  },
];

const PrivacyPolicy = () => {
  return (
    <>
      <PageHero
        eyebrow="Legal & Privacy"
        title="Your Privacy."
        highlight="Our Responsibility."
        description="Understand how InnovaRise Technology handles personal information and approaches data privacy."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Privacy Policy" },
        ]}
      />

      {/* PRIVACY HIGHLIGHTS */}

      <section className="border-b border-slate-100 bg-white py-12">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">

          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 p-6"
              >
                <div className="inline-flex rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Icon size={24} />
                </div>

                <h3 className="mt-4 font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {item.description}
                </p>
              </div>
            );
          })}

        </div>
      </section>

      {/* MAIN CONTENT */}

      <section className="bg-slate-50 py-20 lg:py-24">

        <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">

          {/* TABLE OF CONTENTS */}

          <aside className="rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-28">

            <h3 className="text-lg font-bold text-slate-900">
              Table of Contents
            </h3>

            <div className="mt-3 h-1 w-10 rounded-full bg-blue-600" />

            <nav
              aria-label="Privacy policy contents"
              className="mt-6 space-y-1"
            >
              {sections.map((section, index) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="flex gap-3 rounded-lg px-3 py-3 text-sm leading-6 text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                >
                  <span className="font-semibold text-blue-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {section.title}
                </a>
              ))}

              <a
                href="#privacy-contact"
                className="block rounded-lg px-3 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-700"
              >
                Contact Us
              </a>
            </nav>

          </aside>

          {/* POLICY CONTENT */}

          <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12">

            <div className="border-b border-slate-200 pb-8">

              <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                Privacy Policy
              </span>

              <h2 className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl">
                Privacy Policy
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                InnovaRise Technology
              </p>

              <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                Draft policy pending company review and approval.
              </p>

            </div>

            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 border-b border-slate-100 py-9"
              >

                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  <span className="mr-2 text-blue-600">
                    {index + 1}.
                  </span>

                  {section.title}
                </h3>

                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-sm leading-8 text-slate-600 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.items && (
                  <ul className="mt-5 space-y-3">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-7 text-slate-600 sm:text-base"
                      >
                        <span className="mt-3 h-2 w-2 shrink-0 rounded-full bg-blue-600" />

                        {item}
                      </li>
                    ))}
                  </ul>
                )}

              </section>
            ))}

            {/* CONTACT INFORMATION */}

            <section
              id="privacy-contact"
              className="scroll-mt-28 pt-10"
            >

              <h3 className="text-2xl font-bold text-slate-900">
                Contact Us
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                If you have questions or concerns regarding
                this Privacy Policy or the handling of your
                personal information, please contact our team.
              </p>

              <div className="mt-6 rounded-2xl bg-slate-50 p-6">

                <div className="flex items-center gap-3">
                  <Mail className="text-blue-600" size={22} />

                  <h4 className="font-bold text-slate-900">
                    {company.name}
                  </h4>
                </div>

                {company.email && (
                  <a
                    href={`mailto:${company.email}`}
                    className="mt-4 block break-words text-sm text-blue-600 hover:underline"
                  >
                    {company.email}
                  </a>
                )}

                {company.address && (
                  <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">
                    {company.address}
                  </p>
                )}

                <Link
                  to="/contact"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
                >
                  Contact Our Team
                  <ArrowUpRight size={16} />
                </Link>

              </div>

            </section>

          </article>

        </div>

      </section>
    </>
  );
};

export default PrivacyPolicy;
