import HeroShapeSplit from "@/components/sections/hero/HeroShapeSplit";
import GalleryWordPanels from "@/components/sections/gallery/GalleryWordPanels";
import PricingScopeColumns from "@/components/sections/pricing/PricingScopeColumns";
import ProcessBentoPanels from "@/components/sections/features/ProcessBentoPanels";
import FaqHairlineIndex from "@/components/sections/faq/FaqHairlineIndex";
import TestimonialPortraitQuote from "@/components/sections/testimonial/TestimonialPortraitQuote";
import ContactUnderlineForm from "@/components/sections/contact/ContactUnderlineForm";
import ModelStage from "@/components/kit/ModelStage";
import LoaderWordmarkHandoff from "@/components/loaders/LoaderWordmarkHandoff";

export default function HomePage() {
  return (
    <>
      <ModelStage
        shape="ribbon"
        fixed={{
          sm: {
            y: 0.8,
            scale: 0.7
          },
          scroll: {
            rotate: 540,
            tilt: 14,
            scale: 0.08,
            x: 0.05
          }
        }}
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
            text: "JAN 25 TOURNAMENT",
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
              category: "JAN 25, 2027 TOURNAMENT",
              description: "Single official tournament on Jan 25, 2027. $300 team ($100/person, 3-4 players). $1,200 1st prize, $700 2nd prize. Refs, jerseys, indoor gym & food included.",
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
          tag="03 / OFFICIAL TOURNAMENT & RATES"
          title="JANUARY 25, 2027 TOURNAMENT"
          description="Join the GTA's official 1-day tournament on January 25, 2027. Full-day indoor gym access, certified refs, jerseys, food & drinks, and $1,900 total cash prizes."
          items={[
            {
              title: "JAN 25, 2027 TOURNAMENT",
              description: "Single official tournament. Squad size 3-4 players per team.",
              price: "$300 CAD",
              period: "Full Team Entry ($100 per person)",
              specs: [
                {
                  label: "Tournament Date",
                  value: "January 25, 2027 (Full Day Access)"
                },
                {
                  label: "Team Roster",
                  value: "3 - 4 People per Team"
                },
                {
                  label: "1st Place Prize",
                  value: "$1,200 Cash Prize"
                },
                {
                  label: "2nd Place Prize",
                  value: "$700 Cash Prize"
                },
                {
                  label: "Included",
                  value: "Certified Refs, Game Jerseys, Full-Day Indoor Gym Access"
                },
                {
                  label: "Amenities",
                  value: "Food, Snacks & Drinks Available On-Site"
                }
              ],
              button: {
                text: "Register Tournament Team",
                href: "#contact"
              }
            },
            {
              title: "WEEKLY RUNS & LEAGUES",
              description: "Regular seasonal competition and drop-in runs across the GTA.",
              price: "$180 - $320 CAD",
              period: "Per Player",
              specs: [
                {
                  label: "Format",
                  value: "Weekly Open Runs & League Competition"
                },
                {
                  label: "Jersey & Refs",
                  value: "Official League Jersey & Certified Referees"
                },
                {
                  label: "Playoffs & Stats",
                  value: "Full Playoff Bracket & Live Online Dashboard"
                },
                {
                  label: "Locations",
                  value: "Toronto, Mississauga, Markham & Brampton"
                }
              ],
              button: {
                text: "Register for League",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessBentoPanels" data-webild-section-id="ProcessBentoPanels-1" data-section="process" className="relative z-[45]">
        <ProcessBentoPanels
          tag="04 / OUR CODE"
          title="Built for true ballers."
          description="The standards behind every run, league game, and our January 25 tournament across the GTA."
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
          tag="05 / TOURNAMENT & GAME FAQ"
          title="Got Questions?"
          items={[
            {
              title: "When is the upcoming tournament and what are the fees?",
              description: "Our single official tournament takes place on January 25, 2027. Entry fee is $100 per person, or $300 per full team (3-4 people per team)."
            },
            {
              title: "What are the cash prizes for the January 25 tournament?",
              description: "1st place wins a $1,200 cash prize, and 2nd place wins a $700 cash prize."
            },
            {
              title: "What is included with our tournament entry?",
              description: "Your registration includes certified referees, custom game jerseys, and full-day indoor gym access. Food, snacks, and drinks are available on site."
            },
            {
              title: "Are there any other tournament dates?",
              description: "No, January 25, 2027 is our single official tournament listing."
            },
            {
              title: "Where are games and weekly runs held?",
              description: "Games, tournament play, and weekly runs are held at premier indoor facilities across the GTA, including our primary hub at 75 Carl Hall Rd in Toronto."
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
              label: "Playing experience / Squad roster",
              placeholder: "3-4 player names, experience level"
            },
            {
              name: "details",
              label: "Team notes",
              type: "textarea",
              placeholder: "Preview registration details or questions for Jan 25 tournament / leagues"
            }
          ]}
          servicesLabel="Registration type"
          services={[
            "Jan 25 Tournament Squad",
            "Jan 25 Free Agent",
            "Weekly Runs",
            "League Registration"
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