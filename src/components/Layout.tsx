import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="BIG CITY BUCKETS"
          navItems={[
            {
              name: "Leagues & Runs",
              href: "#pricing"
            },
            {
              name: "The Experience",
              href: "#process"
            },
            {
              name: "Players & Awards",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Register Now",
              href: "#contact"
            }
          ]}
          contact={{
            text: "run@bigcitybuckets.ca",
            href: "mailto:run@bigcitybuckets.ca"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="BIG CITY BUCKETS"
          links={[
            {
              text: "Leagues & Runs",
              href: "#pricing"
            },
            {
              text: "Registration",
              href: "#contact"
            },
            {
              text: "FAQ",
              href: "#faq"
            },
            {
              text: "Policies",
              href: "#"
            }
          ]}
          tagline="CITY. COURT. CULTURE. Toronto's premier basketball community."
          copyright="© 2026 BIG CITY BUCKETS. All rights reserved."
        />
      </footer>
    </div>
  );
}
