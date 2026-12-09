import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  ArrowRight,
  MessageSquare,
  Building2,
  Globe,
  Plus,
  Minus,
  BriefcaseBusiness,
} from "lucide-react";

import ExternalFormCTA from "../components/ExternalFormCTA";
import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";

import services from "../data/services";
import company from "../data/company";

const faqs = [
  {
    question: "What services does InnovaRise Technology provide?",
    answer:
      "InnovaRise Technology offers IT staffing, talent acquisition, technology consulting, workforce solutions, software development, healthcare staffing, AI engineering, and app development services.",
  },
  {
    question: "How can I request a business consultation?",
    answer:
      "Use the Submit Your Requirement button to access our online enquiry form when available, or contact our team directly.",
  },
  {
    question: "Do you offer customized business solutions?",
    answer:
      "Our approach focuses on understanding your business requirements and identifying technology and workforce solutions aligned with your objectives.",
  },
  {
    question: "Can InnovaRise help us find skilled IT professionals?",
    answer:
      "Our IT staffing and talent acquisition services are designed to help organizations identify professionals with relevant technical skills and experience.",
  },
  {
    question: "How can I apply for career opportunities?",
    answer:
      "Visit our Careers page to explore career information and available opportunities at InnovaRise Technology.",
  },
  {
    question: "Can I enquire about multiple services?",
    answer:
      "Yes. You can describe multiple service requirements in our business enquiry form or contact our team directly.",
  },
];

const ContactPage = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  // CONTACT INFORMATION

  const contactDetails = [
    {
      icon: Mail,
      title: "Email Us",
      description: "For business enquiries and partnerships.",
      value: company.email,
      href: company.email
        ? `mailto:${company.email}`
        : null,
    },
    {
      icon: Phone,
      title: "Call Us",
      description: "Connect directly with our team.",
      value: company.phone,
      href: company.phone
        ? `tel:${company.phone.replace(/[^\d+]/g, "")}`
        : null,
    },
    {
      icon: MapPin,
      title: "Visit Us",
      description: "Our corporate office location.",
      value: company.address,
      href: company.address ? company.googleMapsUrl || null : null,
    },
    {
      icon: Clock,
      title: "Business Hours",
      description: "Our team's working schedule.",
      value: company.businessHours,
      href: null,
    },
  ];

  const socialLinks = [
  {
    icon: Globe,
    name: "LinkedIn",
    url: company.socialLinks?.linkedin,
  },
  {
    icon: Globe,
    name: "Instagram",
    url: company.socialLinks?.instagram,
  },
  {
    icon: Globe,
    name: "Facebook",
    url: company.socialLinks?.facebook,
  },
  {
    icon: Globe,
    name: "Twitter",
    url: company.socialLinks?.twitter,
  },
].filter((social) => social.url);

  return (
    <>
      {/* PAGE HERO */}

      <PageHero
        eyebrow="Contact InnovaRise"
        title="Great Partnerships Begin"
        highlight="With a Conversation."
        description="Whether you're looking for innovative technology solutions, skilled professionals, or a strategic business partner, we're here to help you take the next step."
        breadcrumbs={[
          { label: "Contact Us" },
        ]}
        ctaText="Get In Touch"
        ctaLink="/contact#enquiry"
      />

      {/* CONTACT INFORMATION */}

      <section className="bg-white py-20 lg:py-24">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <SectionHeading
            eyebrow="Connect With Us"
            title="We're Here to Help."
            description="Connect with our team to discuss your business requirements, technology challenges, and workforce needs."
            centered
          />

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {contactDetails.map((detail) => {
              const Icon = detail.icon;

              return (
                <article
                  key={detail.title}
                  className="group relative overflow-hidden rounded-[26px] border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >

                  <div className="inline-flex rounded-2xl bg-blue-50 p-4 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">

                    <Icon size={28} strokeWidth={1.8} />

                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-950">
                    {detail.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {detail.description}
                  </p>

                  {detail.href ? (
                    <a
                      href={detail.href}
                      target={
                        detail.icon === MapPin
                          ? "_blank"
                          : undefined
                      }
                      rel={
                        detail.icon === MapPin
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="mt-5 inline-flex items-start gap-2 break-all text-sm font-semibold text-blue-600 hover:text-blue-800"
                    >
                      {detail.value}
                      <ArrowUpRight
                        size={16}
                        className="shrink-0"
                      />
                    </a>
                  ) : (
                    <p className="mt-5 break-words text-sm font-semibold text-slate-700">
                      {detail.value || "Details coming soon"}
                    </p>
                  )}

                  <div className="absolute bottom-0 left-0 h-1 w-0 bg-blue-600 transition-all duration-500 group-hover:w-full" />

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* BUSINESS ENQUIRY - GOOGLE FORM */}

      <ExternalFormCTA
        id="enquiry"
        eyebrow="Business Enquiry"
        title="Tell Us About Your"
        highlight="Business Requirements."
        description="Whether you need skilled professionals, innovative software solutions or strategic technology consulting, share your requirements with our team through our online enquiry form."
        buttonText="Submit Your Requirement"
        formUrl={company.forms?.clientRequirement}
        icon={Building2}
        features={[
          "Your name and business contact details",
          "Company or organization information",
          "Required technology or staffing service",
          "Estimated budget and project timeline (if available)",
          "Detailed business requirements",
        ]}
      />

      {/* SERVICES AND SOCIAL LINKS */}
      <section className="bg-[#07152f] py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center gap-3 text-blue-300">
            <MessageSquare size={20} />
            <h2 className="text-xl font-bold text-white">How Can We Help You?</h2>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.path}
                  to={service.path}
                  className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 transition hover:border-blue-400/40 hover:bg-white/10"
                >
                  <div className="rounded-lg bg-blue-500/15 p-2 text-blue-300">
                    <Icon size={19} />
                  </div>
                  <span className="flex-1 text-sm font-medium text-slate-200">{service.title}</span>
                  <ArrowUpRight size={16} className="shrink-0 text-slate-400 group-hover:text-blue-300" />
                </Link>
              );
            })}
          </div>
          {socialLinks.length > 0 && (
            <div className="mt-8 border-t border-white/10 pt-7">
              <p className="text-sm font-semibold text-slate-300">Follow Us</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300 transition hover:border-blue-400 hover:bg-blue-600 hover:text-white">
                    <Globe size={19} />
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SPECIALIZED CONTACT OPTIONS */}

      <section className="bg-white py-24 lg:py-28">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <SectionHeading
            eyebrow="Find the Right Connection"
            title="How Can We Assist You?"
            description="Explore the right channel based on your requirements."
            centered
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">

            {[
              {
                icon: Building2,
                title: "Business & Partnerships",
                description:
                  "Discuss business collaborations, technology requirements, and strategic partnership opportunities.",
                link: "/contact#enquiry",
                button: "Discuss Your Requirements",
              },
              {
                icon: BriefcaseBusiness,
                title: "Careers & Recruitment",
                description:
                  "Explore career opportunities and take the next step in your professional journey.",
                link: "/careers",
                button: "Explore Careers",
              },
              {
                icon: Globe,
                title: "Technology Solutions",
                description:
                  "Discover our technology capabilities and explore solutions aligned with your business objectives.",
                link: "/services",
                button: "Explore Our Services",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="group flex flex-col rounded-[28px] border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-xl"
                >

                  <div className="w-fit rounded-2xl bg-blue-50 p-4 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">

                    <Icon size={30} strokeWidth={1.8} />

                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-950">
                    {item.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <Link
                    to={item.link}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:text-blue-800"
                  >

                    {item.button}

                    <ArrowUpRight size={17} />

                  </Link>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* OFFICE LOCATION */}

      {company.address && (
        <section className="bg-slate-50 py-24 lg:py-28">

          <div className="mx-auto max-w-7xl px-6 lg:px-8">

            <div className="grid items-center gap-12 lg:grid-cols-2">

              <div>

                <SectionHeading
                  eyebrow="Our Location"
                  title="Visit Our Office."
                  description="Connect with the InnovaRise Technology team at our corporate office."
                />

                <div className="mt-8 flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6">

                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">

                    <MapPin size={26} />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-950">
                      Corporate Office
                    </h3>

                    <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600">
                      {company.address}
                    </p>

                  </div>

                </div>

                {company.googleMapsUrl && (
                  <a
                    href={company.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white transition hover:bg-blue-700"
                  >

                    Get Directions

                    <ArrowUpRight size={18} />

                  </a>
                )}

              </div>

              <div className="relative isolate flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-[30px] bg-[#07152f] p-10 text-center text-white">

                <div className="absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-blue-600/30 blur-[90px]" />

                <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-blue-300">

                  <MapPin size={64} strokeWidth={1.5} />

                </div>

                <h3 className="mt-6 text-2xl font-bold">
                  InnovaRise Technology
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-7 text-slate-300">
                  {company.address}
                </p>

              </div>

            </div>

          </div>

        </section>
      )}

      {/* FAQ SECTION */}

      <section className="bg-slate-50 py-24 lg:py-28">

        <div className="mx-auto max-w-4xl px-6 lg:px-8">

          <SectionHeading
            eyebrow="Frequently Asked Questions"
            title="Have Questions? We Have Answers."
            description="Find answers to common questions about our services, business enquiries, and career opportunities."
            centered
          />

          <div className="mt-12 space-y-4">

            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <article
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border bg-white transition ${
                    isOpen
                      ? "border-blue-200 shadow-md"
                      : "border-slate-200"
                  }`}
                >

                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() =>
                      setActiveFaq(
                        isOpen ? null : index
                      )
                    }
                    className="flex w-full cursor-pointer items-center justify-between gap-5 px-6 py-6 text-left"
                  >

                    <span
                      className={`text-sm font-bold sm:text-base ${
                        isOpen
                          ? "text-blue-600"
                          : "text-slate-900"
                      }`}
                    >
                      {faq.question}
                    </span>

                    <div
                      className={`shrink-0 rounded-xl p-2 transition ${
                        isOpen
                          ? "bg-blue-600 text-white"
                          : "bg-blue-50 text-blue-600"
                      }`}
                    >

                      {isOpen ? (
                        <Minus size={19} />
                      ) : (
                        <Plus size={19} />
                      )}

                    </div>

                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    hidden={!isOpen}
                    className="px-6 pb-6"
                  >

                    <p className="border-t border-slate-100 pt-5 text-sm leading-8 text-slate-600">

                      {faq.answer}

                    </p>

                  </div>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* FINAL CTA */}

      <section className="relative isolate overflow-hidden bg-[#07152f] py-20 text-white lg:py-24">

        <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[450px] w-[450px] rounded-full bg-blue-600/30 blur-[110px]" />

        <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-blue-300">
            Your Next Step Starts Here
          </p>

          <h2 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">

            Together, Let's Create

            <span className="block text-blue-300">
              New Possibilities.
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300">

            From finding the right talent to developing
            innovative technology solutions, InnovaRise
            Technology is ready to explore your business
            requirements.

          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">

            <Link
              to="/contact#enquiry"
              className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white transition hover:-translate-y-1 hover:bg-blue-500"
            >

              Start a Conversation

              <ArrowUpRight size={18} />

            </Link>

            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-sm font-bold text-white transition hover:bg-white/10"
            >

              Explore Our Services

              <ArrowRight size={18} />

            </Link>

          </div>

        </div>

      </section>

    </>
  );
};

export default ContactPage;
