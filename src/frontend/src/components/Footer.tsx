import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiX, SiYoutube } from "react-icons/si";
import { toast } from "sonner";

const FOOTER_LINKS = {
  Support: [
    { label: "Size Guide", to: "/catalog" as const },
    { label: "Shipping Info", to: "/catalog" as const },
    { label: "Returns & Exchanges", to: "/catalog" as const },
    { label: "Track Order", to: "/catalog" as const },
    { label: "Contact Us", to: "/catalog" as const },
  ],
  Company: [
    { label: "About HHH", to: "/" as const },
    { label: "Careers", to: "/" as const },
    { label: "Press", to: "/" as const },
    { label: "Sustainability", to: "/" as const },
  ],
  Legal: [
    { label: "Privacy Policy", to: "/" as const },
    { label: "Terms of Service", to: "/" as const },
    { label: "Cookie Policy", to: "/" as const },
  ],
};

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("You're in! Welcome to the HHH squad.", {
      description: "Expect exclusive deals in your inbox.",
    });
    setEmail("");
  };

  const currentYear = new Date().getFullYear();
  const utm = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      {/* Newsletter */}
      <div className="border-b border-border bg-muted/40">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-black text-xl tracking-tight text-foreground">
                JOIN THE INNER CIRCLE
              </h3>
              <p className="text-muted-foreground text-sm mt-1">
                Exclusive drops, early access, and members-only deals.
              </p>
            </div>
            <form
              onSubmit={handleSubscribe}
              className="flex gap-2 w-full md:w-auto"
              data-ocid="newsletter-form"
            >
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="bg-input border-input min-w-64 rounded-sm text-sm"
                data-ocid="newsletter-email-input"
              />
              <Button
                type="submit"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold tracking-widest text-xs uppercase rounded-sm px-6"
                data-ocid="newsletter-submit"
              >
                SUBSCRIBE
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="font-display font-black text-2xl text-foreground tracking-widest"
            >
              HHH
            </Link>
            <p className="text-muted-foreground text-sm mt-3 leading-relaxed max-w-48">
              Performance footwear engineered for those who refuse to settle.
            </p>
            <div className="flex gap-3 mt-5">
              {[
                { Icon: SiFacebook, label: "Facebook", href: "/" },
                {
                  Icon: SiInstagram,
                  label: "Instagram",
                  href: "https://www.instagram.com/hhh_shoe_store",
                },
                { Icon: SiX, label: "X (Twitter)", href: "/" },
                {
                  Icon: SiYoutube,
                  label: "YouTube",
                  href: "https://www.youtube.com/@HHHshoestore",
                },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href !== "/" ? "_blank" : undefined}
                  rel={href !== "/" ? "noopener noreferrer" : undefined}
                  className="w-9 h-9 flex items-center justify-center border border-border text-muted-foreground hover:text-foreground hover:border-foreground transition-colors duration-200"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-bold text-xs uppercase tracking-widest text-foreground mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            © {currentYear} HHH. Built with love using{" "}
            <a
              href={utm}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
          <p className="uppercase tracking-wider">
            Designed for the relentless.
          </p>
        </div>
      </div>
    </footer>
  );
}
