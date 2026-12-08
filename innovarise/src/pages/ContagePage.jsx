
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowUpRight,
  ArrowRight,
  Send,
  CheckCircle2,
  MessageSquare,
  Building2,
  Globe,
  Linkedin,
  Instagram,
  Facebook,
  Twitter,
  Plus,
  Minus,
  BriefcaseBusiness,
} from "lucide-react";

import PageHero from "../components/PageHero";
import SectionHeading from "../components/SectionHeading";

import services from "../data/services";
import company from "../data/company";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  service: "",
  location: "",
  budget: "",
  message: "",
  consent: false,
};

const faqs = [
  {
    question: "What services does InnovaRise Technology provide?",
    answer:
      "InnovaRise Technology offers IT staffing, talent acquisition, technology consulting, workforce solutions, software development, healthcare staffing, AI engineering, and app development services.",
  },
  {
    question: "How can I request a business consultation?",
    answer:
      "You can connect with our team through our official contact channels to discuss your business requirements and explore suitable solutions.",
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
      "Yes. You can select Multiple Services in the enquiry form and describe your requirements in the message section.",
  },
];

const ContactPage = () => {
  const [formData, setFormData] = useState(initialForm);

  const [activeFaq, setActiveFaq] = useState(null);

  const [status, setStatus] = useState({
    type: "",
    message: "",
  });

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
      href: company.googleMapsUrl || null,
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
      icon: Linkedin,
      name: "LinkedIn",
      url: company.socialLinks.linkedin,
    },
    {
      icon: Instagram,
      name: "Instagram",
      url: company.socialLinks.instagram,
    },
    {
      icon: Facebook,
      name: "Facebook",
      url: company.socialLinks.facebook,
    },
    {
      icon: Twitter,
      name: "Twitter",
      url: company.socialLinks.twitter,
    },
  ].filter((social) => social.url);

  // FORM INPUT HANDLER

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setStatus({
      type: "",
      message: "",
    });
  };

  // FORM SUBMISSION
  // Email integration will be implemented later.

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.service ||
      !formData.message.trim()
    ) {
      setStatus({
        type: "error",
        message: "Please complete all required fields.",
      });

      return;
    }

    if (!formData.consent) {
      setStatus({
        type: "error",
        message: "Please accept the Privacy Policy.",
      });

      return;
    }

    // Future integration:
    // Google Apps Script, EmailJS or backend API.

    setStatus({
      type: "info",
      message:
        "Your form details have been validated. Online enquiry submission is not yet enabled, and your information has not been sent.",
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

      {/* BUSINESS ENQUIRY SECTION */}

      <section
        id="enquiry"
        className="scroll-mt-24 bg-slate-50 py-24 lg:py-28"
      >

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">

            {/* LEFT SIDE */}

            <div className="relative isolate overflow-hidden rounded-[32px] bg-[#07152f] p-8 text-white sm:p-10 lg:sticky lg:top-28">

              {/* BACKGROUND EFFECTS */}

              <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-[400px] w-[400px] rounded-full bg-blue-600/30 blur-[100px]" />

              <div className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[100px]" />

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-blue-300">

                <MessageSquare size={15} />

                Let's Talk Business

              </div>

              <h2 className="mt-7 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">

                Let's Build Something

                <span className="mt-2 block text-blue-300">
                  Great Together.
                </span>

              </h2>

              <p className="mt-6 text-sm leading-8 text-slate-300">
                Share your business goals, challenges,
                and requirements with us. Together, we
                can explore the right technology and
                workforce solutions for your organization.
              </p>

              <div className="mt-8 border-t border-white/10 pt-8">

                <h3 className="text-sm font-bold uppercase tracking-widest text-blue-300">
                  How Can We Help You?
                </h3>

                <div className="mt-6 space-y-3">

                  {services.map((service) => {
                    const Icon = service.icon;

                    return (
                      <Link
                        key={service.path}
                        to={service.path}
                        className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 transition hover:border-blue-400/40 hover:bg-white/10"
                      >

                        <div className="rounded-lg bg-blue-500/15 p-2 text-blue-300">

                          <Icon size={19} />

                        </div>

                        <span className="flex-1 text-sm font-medium text-slate-200">
                          {service.title}
                        </span>

                        <ArrowUpRight
                          size={16}
                          className="text-slate-500 transition group-hover:text-blue-300"
                        />

                      </Link>
                    );
                  })}

                </div>

              </div>

              {/* SOCIAL MEDIA */}

              {socialLinks.length > 0 && (
                <div className="mt-8 border-t border-white/10 pt-7">

                  <p className="text-sm font-semibold text-slate-300">
                    Follow Us
                  </p>

                  <div className="mt-4 flex flex-wrap gap-3">

                    {socialLinks.map((social) => {
                      const Icon = social.icon;

                      return (
                        <a
                          key={social.name}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={social.name}
                          className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-blue-400 hover:bg-blue-600 hover:text-white"
                        >
                          <Icon size={19} />
                        </a>
                      );
                    })}

                  </div>

                </div>
              )}

            </div>

            {/* RIGHT SIDE - CONTACT FORM */}

            <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-10">

              <div className="inline-flex rounded-2xl bg-blue-50 p-4 text-blue-600">

                <Send size={28} strokeWidth={1.8} />

              </div>

              <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-950">
                Send Us an Enquiry
              </h2>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                Tell us a little about yourself and
                your business requirements.
              </p>

              {/* TEMPORARY PREVIEW NOTICE */}

              <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-800">
                Online enquiry submission is currently
                unavailable. This form is a development
                preview and does not send information.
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
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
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
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className={inputClass}
                    />

                  </div>

                  {/* PHONE NUMBER */}

                  <div>

                    <label
                      htmlFor="phone"
                      className={labelClass}
                    >
                      Phone Number *
                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      maxLength={25}
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      className={inputClass}
                    />

                  </div>

                  {/* COMPANY NAME */}

                  <div>

                    <label
                      htmlFor="companyName"
                      className={labelClass}
                    >
                      Company Name
                    </label>

                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      autoComplete="organization"
                      maxLength={150}
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="Your organization"
                      className={inputClass}
                    />

                  </div>

                  {/* LOCATION */}

                  <div>

                    <label
                      htmlFor="location"
                      className={labelClass}
                    >
                      Location
                    </label>

                    <input
                      id="location"
                      name="location"
                      type="text"
                      maxLength={150}
                      value={formData.location}
                      onChange={handleChange}
                      placeholder="City, Country"
                      className={inputClass}
                    />

                  </div>

                  {/* SERVICE SELECTION */}

                  <div>

                    <label
                      htmlFor="service"
                      className={labelClass}
                    >
                      Service Required *
                    </label>

                    <select
                      id="service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className={inputClass}
                    >

                      <option value="">
                        Select a service
                      </option>

                      {services.map((service) => (
                        <option
                          key={service.path}
                          value={service.title}
                        >
                          {service.title}
                        </option>
                      ))}

                      <option value="Multiple Services">
                        Multiple Services
                      </option>

                      <option value="Other">
                        Other / General Enquiry
                      </option>

                    </select>

                  </div>

                </div>

                {/* ESTIMATED BUDGET */}

                <div>

                  <label
                    htmlFor="budget"
                    className={labelClass}
                  >
                    Estimated Budget (Optional)
                  </label>

                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className={inputClass}
                  >

                    <option value="">
                      Select your estimated budget
                    </option>

                    <option>Below ₹50,000</option>

                    <option>₹50,000 - ₹1 Lakh</option>

                    <option>₹1 Lakh - ₹5 Lakhs</option>

                    <option>₹5 Lakhs - ₹10 Lakhs</option>

                    <option>₹10 Lakhs - ₹25 Lakhs</option>

                    <option>Above ₹25 Lakhs</option>

                    <option>To Be Discussed</option>

                  </select>

                </div>

                {/* MESSAGE */}

                <div>

                  <label
                    htmlFor="message"
                    className={labelClass}
                  >
                    Tell Us About Your Requirements *
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    maxLength={2000}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your business requirements, project objectives, challenges, or staffing needs..."
                    className={`${inputClass} resize-y`}
                  />

                  <p className="mt-2 text-right text-xs text-slate-400">
                    {formData.message.length}/2000 characters
                  </p>

                </div>

                {/* PRIVACY CONSENT */}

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
                    information for responding to my
                    business enquiry in accordance with
                    the{" "}

                    <Link
                      to="/privacy-policy"
                      className="font-semibold text-blue-600 hover:underline"
                    >
                      Privacy Policy
                    </Link>.

                  </span>

                </label>

                {/* STATUS MESSAGE */}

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
                  className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
                >

                  Preview Enquiry

                  <Send
                    size={18}
                    className="transition group-hover:translate-x-1"
                  />

                </button>

                <p className="text-center text-xs leading-6 text-slate-400">
                  Fields marked with * are required.
                </p>

              </form>

            </div>

          </div>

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
