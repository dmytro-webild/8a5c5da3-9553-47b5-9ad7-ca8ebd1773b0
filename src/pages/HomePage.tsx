import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import Basketball from "@/components/models/Basketball";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        model={<Basketball />}
        fixed={{
          sm: {
            y: 0.75,
            scale: 0.75
          },
          scroll: {
            rotate: 720,
            tilt: 18,
            scale: 0.08,
            x: 0.05
          }
        }}
        autoRotate={10}
        pointer={1.5}
        dpr={{
          lg: 1.5,
          sm: 1.25
        }}
      />

      <LoaderWordmarkHandoff
        brand="BIG CITY BUCKETS"
      />

      <div id="hero" data-webild-section="HeroShapeSplit" data-webild-section-id="HeroShapeSplit-1" data-section="hero" className="relative z-[45]">
        <HeroShapeSplit
          tag="GTA BASKETBALL"
          title="THE CITY IS OUR COURT."
          description="Toronto's premier basketball organization for leagues, tournaments, and weekly runs."
          primaryButton={{
            text: "REGISTER NOW",
            href: "#contact"
          }}
          secondaryButton={{
            text: "EXPLORE LEAGUES",
            href: "#pricing"
          }}
          scrollLabel="SCROLL TO EXPLORE"
          introDelay={1.7}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryWordPanels" data-webild-section-id="GalleryWordPanels-1" data-section="gallery" className="relative z-[45]" data-scene>
        <GalleryWordPanels
          label="02 / THE GAME"
          title="BUILT FOR THE GTA"
          items={[
            {
              title: "RUNS",
              category: "WEEKLY OPEN RUNS",
              description: "Drop-in competitive runs hosted weekly across top courts in Toronto, Mississauga, and Markham.",
              imageSrc: "https://img.b2bpic.net/free-photo/teenage-playing-basketball-outdoors_23-2148800869.jpg",
              imageAlt: "Teenage playing basketball outdoors"
            },
            {
              title: "LEAGUES",
              category: "GTA COMPETITION",
              description: "Full-season organized leagues with certified referees, detailed player statistics, and postseason playoffs.",
              imageSrc: "https://img.b2bpic.net/free-photo/vertical-shot-young-man-throwing-ball-into-basketball-basket_181624-39702.jpg",
              imageAlt: "Vertical shot of a young man throwing ball into the basketball basket"
            },
            {
              title: "CLASH",
              category: "ONE DAY TOURNAMENTS",
              description: "High-stakes weekend bracket tournaments where local squads compete for cash prizes and bragging rights.",
              imageSrc: "https://img.b2bpic.net/free-photo/metal-basketball-hoop_23-2147821018.jpg",
              imageAlt: "Metal basketball hoop"
            },
            {
              title: "GEAR",
              category: "STREETWEAR MERCH",
              description: "Heavyweight hoodies, custom game jerseys, and premium accessories built for hoopers on and off court.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-happy-smiling-black-man-doing-sports-playing-basketball-sunrise-active-lifestyle-summer-morning_285396-1477.jpg",
              imageAlt: "Young happy smiling black man doing sports, playing basketball on sunrise, active lifestyle, summer morning"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingScopeColumns" data-webild-section-id="PricingScopeColumns-1" data-section="pricing" className="relative z-[45]">
        <PricingScopeColumns
          tag="Membership Tiers"
          title="Find your level"
          description="Pick the schedule and commitment level that matches your game across the GTA."
          items={[
            {
              title: "Part-Time",
              description: "One game per week plus entry into playoff rounds.",
              price: "$180 CAD",
              period: "Per player",
              specs: [
                {
                  label: "Games",
                  value: "1 game per week"
                },
                {
                  label: "Jersey",
                  value: "Official league jersey"
                },
                {
                  label: "Playoffs",
                  value: "Playoff entry included"
                },
                {
                  label: "Stats",
                  value: "Per-game stat tracking"
                }
              ],
              button: {
                text: "Register now",
                href: "#contact"
              }
            },
            {
              title: "Full-Time",
              description: "Multiple weekly games with full league media coverage.",
              price: "$320 CAD",
              period: "Per player",
              specs: [
                {
                  label: "Games",
                  value: "Multiple games per week"
                },
                {
                  label: "Jersey",
                  value: "Official league jersey"
                },
                {
                  label: "Playoffs",
                  value: "Guaranteed playoff access"
                },
                {
                  label: "Stats",
                  value: "Full online dashboard"
                }
              ],
              button: {
                text: "Register now",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="03 / OUR CODE"
          title="Built for true ballers."
          description="The standards behind every run and tournament across the GTA."
          items={[
            {
              title: "Earn every bucket",
              description: "Compete with intensity every minute you step onto the court."
            },
            {
              title: "Respect the game",
              description: "Certified refs, fair calls, and organized stat tracking every game."
            },
            {
              title: "Rep your city",
              description: "Bring your squad from Toronto, Mississauga, Markham, or Brampton."
            },
            {
              title: "Elevate the culture",
              description: "High-impact media, player awards, and community runs all year."
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqHairlineIndex" data-webild-section-id="FaqHairlineIndex-1" data-section="faq" className="relative z-[45]">
        <FaqHairlineIndex
          tag="05 / GAME FAQ"
          title="Got Questions?"
          items={[
            {
              title: "Where are games played?",
              description: "Games and weekly runs are held at premier facilities across the GTA, including our primary hub at 75 Carl Hall Rd in Toronto."
            },
            {
              title: "How do I register as a free agent?",
              description: "Submit a player registration preview form on our contact section. Select your experience level and preferred GTA location to get placed."
            },
            {
              title: "What is included in league fees?",
              description: "League packages start from $180 CAD for part-time tiers and $320 CAD for full-time competition, covering certified refs and court time."
            },
            {
              title: "Can I bring my own team?",
              description: "Yes. You can register a full team preview roster. Full-time divisions include ref fees, stat tracking, awards, and playoff eligibility."
            },
            {
              title: "Are drop-in weekly runs available?",
              description: "Weekly runs operate on a scheduled basis throughout Toronto, Mississauga, Markham, Brampton, and Vaughan for hoopers of all levels."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPortraitQuote" data-webild-section-id="TestimonialPortraitQuote-1" data-section="testimonial" className="relative z-[45]">
        <TestimonialPortraitQuote
          label="PLAYER VOICES"
          title="CITY'S NEXT NAMES"
          items={[
            {
              quote: "The energy in the Tuesday night run is unmatched. High competition, crisp referees, and great community vibes every single week in Toronto.",
              name: "Imogen Turner",
              role: "Point Guard, Downtown Run",
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-girl-with-basketball-ball_23-2148459609.jpg",
              imageAlt: "High angle of girl with basketball ball"
            },
            {
              quote: "Playing in BIG CITY BUCKETS brought our team together. The schedule is tight, playoff stats are legit, and earning the trophy felt like a real championship.",
              name: "Ethan Barnes",
              role: "League Captain, Vaughan Hoops",
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-bouncing-basketball-court_23-2147925203.jpg",
              imageAlt: "Young man bouncing basketball in court"
            },
            {
              quote: "Joined as a free agent and got placed on an incredible squad. Best organized basketball runs in the GTA without question.",
              name: "Leah Fletcher",
              role: "Free Agent, Brampton League",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-working-out-street_23-2148213173.jpg",
              imageAlt: "Young woman working out at the street"
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactUnderlineForm" data-webild-section-id="ContactUnderlineForm-1" data-section="contact" className="relative z-[45]">
        <ContactUnderlineForm
          title="LOCK IN YOUR REGISTRATION"
          fields={[
            {
              name: "fullName",
              label: "Full name",
              placeholder: "Enter your full name",
              required: true
            },
            {
              name: "email",
              label: "Email address",
              type: "email",
              placeholder: "run@bigcitybuckets.ca",
              required: true
            },
            {
              name: "experience",
              label: "Playing experience",
              placeholder: "College, High School, Rec League"
            },
            {
              name: "details",
              label: "Team notes",
              type: "textarea",
              placeholder: "Preview registration details or questions"
            }
          ]}
          servicesLabel="Registration type"
          services={[
            "Full Team",
            "Free Agent",
            "Weekly Runs",
            "Tournament"
          ]}
          button={{
            text: "Submit Preview"
          }}
          successText="Registration preview received. Our staff will contact you shortly."
          sendingText="Submitting registration preview..."
          errorText="Submission error. Please try again."
        />
      </div>
    </>
  );
}
