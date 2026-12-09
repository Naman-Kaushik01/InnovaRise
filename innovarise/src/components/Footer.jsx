
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Mail,
  Phone,
  MapPin,
  Clock,
  Globe,
  BriefcaseBusiness,
} from "lucide-react";

import logo from "../assets/logo.png";
import serviceLinks from "../data/services";
import company from "../data/company";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Technology Expertise", path: "/technology" },
  { name: "Industries", path: "/industries" },
  { name: "Careers", path: "/careers" },
  { name: "Contact Us", path: "/contact" },
];

const Footer = () => {

  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "LinkedIn",
      url: company.socialLinks?.linkedin,
    },
    {
      name: "Instagram",
      url: company.socialLinks?.instagram,
    },
    {
      name: "Facebook",
      url: company.socialLinks?.facebook,
    },
    {
      name: "Twitter",
      url: company.socialLinks?.twitter,
    },
  ].filter((social) => social.url);

  const contactDetails = [
    {
      icon: Mail,
      label: "Business Enquiries",
      value: company.email,
      href: company.email
        ? `mailto:${company.email}`
        : null,
    },
    {
      icon: BriefcaseBusiness,
      label: "Career Enquiries",
      value: company.recruitmentEmail,
      href: company.recruitmentEmail
        ? `mailto:${company.recruitmentEmail}`
        : null,
    },
    {
      icon: Phone,
      label: "Phone Number",
      value: company.phone,
      href: company.phone
        ? `tel:${company.phone.replace(/[^\d+]/g, "")}`
        : null,
    },
    {
      icon: MapPin,
      label: "Corporate Office",
      value: company.address,
      href: company.googleMapsUrl || null,
      external: true,
    },
    {
      icon: Clock,
      label: "Business Hours",
      value: company.businessHours,
      href: null,
    },
  ].filter((detail) => detail.value);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#07152f] text-white">

      {/* BACKGROUND EFFECTS */}

      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-cyan-500/5 blur-[120px]" />

      {/* MAIN FOOTER */}

      <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-20 lg:px-8">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1fr_1.3fr] lg:gap-10">

          {/* COMPANY INFORMATION */}

          <div>

            <Link
              to="/"
              aria-label="InnovaRise Technology Homepage"
              className="inline-block rounded-xl bg-white px-4 py-3"
            >

              <img
                src={logo}
                alt="InnovaRise Technology"
                className="h-14 w-auto max-w-[220px] object-contain"
              />

            </Link>

            <p className="mt-6 text-lg font-bold leading-8 text-white">

              Driving Innovation.
              <br />

              Empowering Businesses.
              <br />

              <span className="text-blue-300">
                Connecting Talent with Opportunity.
              </span>

            </p>

            <p className="mt-5 text-sm leading-7 text-slate-400">

              Your trusted partner for technology
              consulting, IT staffing, software
              development, healthcare staffing,
              AI engineering, and comprehensive
              workforce solutions.

            </p>

            {/* SOCIAL MEDIA LINKS */}

            {socialLinks.length > 0 && (
              <div className="mt-7">

                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">

                  Follow Us

                </h4>

                <div className="mt-4 flex flex-wrap gap-3">

                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-xs font-medium text-slate-300 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
                    >

                      <Globe size={15} />

                      {social.name}

                    </a>
                  ))}

                </div>

              </div>
            )}

          </div>

          {/* QUICK LINKS */}

          <div>

            <h3 className="text-base font-bold text-white">
              Quick Links
            </h3>

            <div className="mt-3 h-0.5 w-10 rounded-full bg-blue-500" />

            <ul className="mt-7 space-y-4">

              {quickLinks.map((link) => (
                <li key={link.path}>

                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2.5 text-sm leading-6 text-slate-400 transition hover:text-white"
                  >

                    <ArrowRight
                      size={14}
                      className="shrink-0 text-blue-400 transition-transform group-hover:translate-x-1"
                    />

                    {link.name}

                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* SERVICES */}

          <div>

            <h3 className="text-base font-bold text-white">
              Our Services
            </h3>

            <div className="mt-3 h-0.5 w-10 rounded-full bg-blue-500" />

            <ul className="mt-7 space-y-4">

              {serviceLinks.map((service) => (
                <li key={service.path}>

                  <Link
                    to={service.path}
                    className="group inline-flex items-center gap-2.5 text-sm leading-6 text-slate-400 transition hover:text-white"
                  >

                    <ArrowRight
                      size={14}
                      className="shrink-0 text-blue-400 transition-transform group-hover:translate-x-1"
                    />

                    {service.title}

                  </Link>

                </li>
              ))}

            </ul>

            <Link
              to="/services"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-white"
            >

              View All Services

              <ArrowUpRight size={15} />

            </Link>

          </div>

          {/* CONTACT INFORMATION */}

          <div>

            <h3 className="text-base font-bold text-white">
              Let's Connect
            </h3>

            <div className="mt-3 h-0.5 w-10 rounded-full bg-blue-500" />

            <p className="mt-7 text-sm leading-7 text-slate-400">

              Looking for the right talent or
              innovative technology solutions?
              Let's discuss your business needs.

            </p>

            {/* DYNAMIC CONTACT DETAILS */}

            {contactDetails.length > 0 && (
              <div className="mt-7 space-y-5">

                {contactDetails.map((detail) => {

                  const Icon = detail.icon;

                  return (
                    <div
                      key={detail.label}
                      className="flex items-start gap-3"
                    >

                      <div className="shrink-0 rounded-lg border border-blue-400/10 bg-blue-500/10 p-2.5 text-blue-300">

                        <Icon size={18} />

                      </div>

                      <div className="min-w-0">

                        <p className="text-xs font-semibold text-slate-300">

                          {detail.label}

                        </p>

                        {detail.href ? (
                          <a
                            href={detail.href}
                            target={
                              detail.external
                                ? "_blank"
                                : undefined
                            }
                            rel={
                              detail.external
                                ? "noopener noreferrer"
                                : undefined
                            }
                            className="mt-1 block break-words text-sm leading-6 text-slate-400 transition hover:text-blue-300"
                          >

                            {detail.value}

                          </a>
                        ) : (
                          <p className="mt-1 whitespace-pre-line break-words text-sm leading-6 text-slate-400">

                            {detail.value}

                          </p>
                        )}

                      </div>

                    </div>
                  );
                })}

              </div>
            )}

            {/* CONTACT BUTTON */}

            <Link
              to="/contact"
              className="group mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/10 transition hover:-translate-y-1 hover:bg-blue-500"
            >

              Contact Our Team

              <ArrowUpRight
                size={17}
                className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />

            </Link>

          </div>

        </div>

        {/* BOTTOM BUSINESS CTA */}

        <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:flex-row sm:items-center sm:p-8">

          <div>

            <h3 className="text-lg font-bold text-white sm:text-xl">

              Let's Create New Possibilities Together.

            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-400">

              Explore how InnovaRise Technology can
              support your next business initiative.

            </p>

          </div>

          <Link
            to="/contact#enquiry"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:border-blue-500 hover:bg-blue-600"
          >

            Get In Touch

            <ArrowUpRight size={17} />

          </Link>

        </div>

      </div>

      {/* COPYRIGHT SECTION */}

      <div className="relative border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-6 lg:flex-row lg:px-8">

          <p className="text-center text-xs leading-6 text-slate-400 lg:text-left">

            © {currentYear} InnovaRise Technology.
            All Rights Reserved.

          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">

            <Link
              to="/privacy-policy"
              className="text-xs text-slate-400 transition hover:text-white"
            >

              Privacy Policy

            </Link>

            <span className="hidden h-3 w-px bg-white/15 sm:block" />

            <Link
              to="/terms"
              className="text-xs text-slate-400 transition hover:text-white"
            >

              Terms & Conditions

            </Link>

            <span className="hidden h-3 w-px bg-white/15 sm:block" />

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex cursor-pointer items-center gap-2 text-xs text-slate-400 transition hover:text-white"
            >

              Back to Top

              <span className="rounded-lg border border-white/10 bg-white/5 p-2 text-blue-300 transition group-hover:border-blue-500 group-hover:bg-blue-600 group-hover:text-white">

                <ArrowUp size={15} />

              </span>

            </button>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
