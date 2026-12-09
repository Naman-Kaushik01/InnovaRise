
import { Link } from "react-router-dom";

import {
  FileText,
  Scale,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import PageHero from "../components/PageHero";
import company from "../data/company";

const terms = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    paragraphs: [
      "These Terms and Conditions govern access to and use of the InnovaRise Technology website.",
      "By using this website, you agree to comply with these terms and applicable laws. If you do not agree with these terms, you should discontinue use of the website.",
    ],
  },
  {
    id: "company-services",
    title: "Our Services",
    paragraphs: [
      "InnovaRise Technology offers technology and workforce-related services, which may include:",
    ],
    items: [
      "IT Staffing",
      "Talent Acquisition",
      "Technology Consulting",
      "Workforce Solutions",
      "Software Development",
      "Healthcare Staffing",
      "AI Engineering",
      "App Development",
    ],
    additional:
      "Specific service deliverables, pricing, timelines, responsibilities, and commercial conditions are subject to separately agreed contracts or service agreements.",
  },
  {
    id: "website-use",
    title: "Acceptable Website Use",
    paragraphs: [
      "Users are expected to access and use this website responsibly and for lawful purposes.",
    ],
    items: [
      "Do not submit false, misleading, or fraudulent information.",
      "Do not attempt to gain unauthorized access to website systems.",
      "Do not distribute malicious software or harmful content.",
      "Do not interfere with website functionality or security.",
      "Do not misuse company information or intellectual property.",
      "Do not violate applicable laws or the rights of other individuals.",
    ],
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    paragraphs: [
      "Website content, including company branding, logos, graphics, text, and original design elements, may be protected by applicable intellectual property laws.",
      "Unless otherwise permitted by law or authorized by the relevant rights holder, users must not reproduce, distribute, modify, or commercially exploit protected content without permission.",
    ],
  },
  {
    id: "business-enquiries",
    title: "Business Enquiries",
    paragraphs: [
      "Submitting a business enquiry does not automatically create a contractual relationship with InnovaRise Technology.",
      "Service engagements are subject to mutual agreement, availability, and any applicable commercial or contractual requirements.",
    ],
  },
  {
    id: "career-applications",
    title: "Career Applications",
    paragraphs: [
      "Submitting a career application or expressing interest in employment does not guarantee an interview, job offer, or employment.",
      "Applicants are responsible for ensuring that the information they provide is accurate and complete.",
      "Recruitment decisions may depend on qualifications, business requirements, client requirements, and applicable employment laws.",
    ],
  },
  {
    id: "third-party-links",
    title: "Third-Party Links",
    paragraphs: [
      "This website may contain links to external websites, platforms, or resources for informational purposes.",
      "InnovaRise Technology does not control independently operated third-party websites and is not responsible for their content, availability, or practices.",
    ],
  },
  {
    id: "availability",
    title: "Website Availability",
    paragraphs: [
      "We aim to maintain a reliable and accessible website. However, uninterrupted access, error-free operation, and continuous availability cannot be guaranteed.",
      "Website features or content may be modified, suspended, or updated when necessary.",
    ],
  },
  {
    id: "disclaimer",
    title: "Information Disclaimer",
    paragraphs: [
      "The information provided on this website is intended for general informational purposes.",
      "Although reasonable efforts may be made to maintain accurate information, website content should not be treated as a binding commercial offer or guarantee of specific outcomes.",
    ],
  },
  {
    id: "liability",
    title: "Limitation of Liability",
    paragraphs: [
      "To the extent permitted by applicable law, liability arising from the use of this website may be limited.",
      "Nothing in these terms is intended to exclude or restrict liability where such exclusion or restriction is prohibited by applicable law.",
      "Liability relating to contracted services is governed by the relevant service agreement and applicable law.",
    ],
  },
  {
    id: "privacy",
    title: "Privacy and Data Protection",
    paragraphs: [
      "Personal information provided through our website is subject to our Privacy Policy and applicable data protection requirements.",
    ],
    privacyLink: true,
  },
  {
    id: "governing-law",
    title: "Applicable Laws",
    paragraphs: [
      "Use of this website is subject to applicable laws and regulations.",
      "Specific governing law, jurisdiction, and dispute resolution provisions may be established in the relevant agreements between InnovaRise Technology and its clients.",
    ],
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    paragraphs: [
      "InnovaRise Technology may update these Terms and Conditions to reflect changes in website functionality, services, business practices, or legal requirements.",
      "Updated terms will be made available on this page.",
    ],
  },
];

const TermsPage = () => {
  return (
    <>
      <PageHero
        eyebrow="Legal Information"
        title="Terms &"
        highlight="Conditions."
        description="Understand the terms governing your access to our website and engagement with InnovaRise Technology."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Terms & Conditions" },
        ]}
      />

      {/* INTRODUCTION CARDS */}

      <section className="border-b border-slate-100 bg-white py-12">

        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3 lg:px-8">

          {[
            {
              icon: FileText,
              title: "Clear Terms",
              description:
                "Understand the conditions governing website usage.",
            },
            {
              icon: Scale,
              title: "Responsible Engagement",
              description:
                "Promoting professional and lawful interactions.",
            },
            {
              icon: ShieldCheck,
              title: "Mutual Respect",
              description:
                "Respecting the rights of users and business partners.",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-slate-200 p-6"
              >
                <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Icon size={25} />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>

      </section>

      {/* MAIN TERMS SECTION */}

      <section className="bg-slate-50 py-20 lg:py-24">

        <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">

          {/* SIDEBAR */}

          <aside className="rounded-2xl border border-slate-200 bg-white p-6 lg:sticky lg:top-28">

            <h3 className="text-lg font-bold text-slate-900">
              Table of Contents
            </h3>

            <div className="mt-3 h-1 w-10 rounded-full bg-blue-600" />

            <nav
              aria-label="Terms and conditions contents"
              className="mt-6 space-y-1"
            >
              {terms.map((term, index) => (
                <a
                  key={term.id}
                  href={`#${term.id}`}
                  className="flex gap-3 rounded-lg px-3 py-3 text-sm leading-6 text-slate-600 transition hover:bg-blue-50 hover:text-blue-700"
                >
                  <span className="font-semibold text-blue-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {term.title}
                </a>
              ))}

              <a
                href="#terms-contact"
                className="block rounded-lg px-3 py-3 text-sm text-slate-600 hover:bg-blue-50 hover:text-blue-700"
              >
                Contact Information
              </a>

            </nav>

          </aside>

          {/* TERMS CONTENT */}

          <article className="min-w-0 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 lg:p-12">

            <div className="border-b border-slate-200 pb-8">

              <span className="rounded-full bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700">
                Legal Information
              </span>

              <h2 className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl">
                Terms & Conditions
              </h2>

              <p className="mt-4 text-sm text-slate-500">
                InnovaRise Technology
              </p>

              <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                Draft terms pending company review and approval.
              </p>

            </div>

            {terms.map((term, index) => (
              <section
                key={term.id}
                id={term.id}
                className="scroll-mt-28 border-b border-slate-100 py-9"
              >

                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">

                  <span className="mr-2 text-blue-600">
                    {index + 1}.
                  </span>

                  {term.title}

                </h3>

                {term.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-sm leading-8 text-slate-600 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {term.items && (
                  <ul className="mt-5 space-y-3">

                    {term.items.map((item) => (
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

                {term.additional && (
                  <p className="mt-5 leading-8 text-slate-600">
                    {term.additional}
                  </p>
                )}

                {term.privacyLink && (
                  <Link
                    to="/privacy-policy"
                    className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800"
                  >
                    Read Our Privacy Policy
                    <ArrowUpRight size={17} />
                  </Link>
                )}

              </section>
            ))}

            {/* CONTACT SECTION */}

            <section
              id="terms-contact"
              className="scroll-mt-28 pt-10"
            >

              <h3 className="text-2xl font-bold text-slate-900">
                Contact Information
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                For questions regarding these Terms and
                Conditions, please contact InnovaRise Technology.
              </p>

              <div className="mt-6 rounded-2xl bg-slate-50 p-6">

                <h4 className="font-bold text-slate-900">
                  {company.name}
                </h4>

                {company.email && (
                  <a
                    href={`mailto:${company.email}`}
                    className="mt-3 block break-words text-sm text-blue-600 hover:underline"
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

export default TermsPage;
