import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "@/shared/navigation";
import { useChurchInfo } from "@/domains/church-info/hooks/useChurchInfo";

const exploreLinks = [
  { href: "/about", label: "Our History" },
  { href: "/services", label: "Service Times" },
  { href: "/ministries", label: "Ministries" },
  { href: "/events", label: "Events" },
  { href: "/sermons", label: "Sermons" },
  { href: "/giving", label: "Giving" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const { data: churchInfo } = useChurchInfo();
  const phoneHref = churchInfo?.phone
    ? `tel:${churchInfo.phone.replace(/\s+/g, "")}`
    : undefined;
  const emailHref = churchInfo?.email ? `mailto:${churchInfo.email}` : undefined;

  return (
    <footer className="border-white/10 border-t bg-church-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-4 lg:col-span-4">
            <Link className="inline-flex items-center gap-2.5" to="/">
              <img
                alt="ICC Logo"
                className="h-9 w-auto"
                src="/icc logo no bg.png"
              />
              <span className="font-display font-semibold text-lg text-white tracking-tight">
                The Refuge Church
              </span>
            </Link>
            <p className="max-w-sm text-sm text-white/75 leading-relaxed">
              {churchInfo?.church_name || "I Care Center - Refuge"} — a
              Christ-centered church family where faith meets community.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-4 font-semibold text-church-gold text-xs uppercase tracking-[0.14em]">
              Explore
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/75">
              {exploreLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    className="transition-colors hover:text-white"
                    to={item.href}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="mb-4 font-semibold text-church-gold text-xs uppercase tracking-[0.14em]">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              {churchInfo?.phone && (
                <li className="flex items-center gap-2.5">
                  <Phone
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-church-gold"
                  />
                  <a
                    className="transition-colors hover:text-white"
                    href={phoneHref}
                  >
                    {churchInfo.phone}
                  </a>
                </li>
              )}
              {churchInfo?.email && (
                <li className="flex items-center gap-2.5">
                  <Mail
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-church-gold"
                  />
                  <a
                    className="break-all transition-colors hover:text-white"
                    href={emailHref}
                  >
                    {churchInfo.email}
                  </a>
                </li>
              )}
              {churchInfo?.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-church-gold"
                  />
                  <span className="leading-relaxed">
                    {churchInfo.address}
                    <br />
                    {churchInfo.city}, {churchInfo.state} {churchInfo.zip}
                  </span>
                </li>
              )}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="mb-4 font-semibold text-church-gold text-xs uppercase tracking-[0.14em]">
              Office Hours
            </h4>
            <p className="whitespace-pre-line text-sm text-white/75 leading-relaxed">
              {churchInfo?.office_hours ||
                "Mon-Fri: 9:00 AM-5:00 PM\nSaturday: 9:00 AM-12:00 PM"}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-white/15 border-t pt-8 text-sm text-white/65 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()}{" "}
            {churchInfo?.church_name || "I Care Center - Refuge"}. All rights
            reserved.
          </p>
          <p>Made by the ICC Media Team for our community</p>
        </div>
      </div>
    </footer>
  );
}
