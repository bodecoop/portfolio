import type { Metadata } from "next";
import Image from "next/image";

import {
  Callout,
  Column,
  GlanceCards,
  Learned,
  ProjectIntro,
  Section,
  Subsection,
} from "@/app/components/case-study/CaseStudy";
import CroppedImage from "@/app/components/case-study/CroppedImage";
import HeroCanvas from "@/app/components/case-study/HeroCanvas";
import PhoneVideo from "@/app/components/case-study/PhoneVideo";
import kria1 from "@/public/images/kria-1.png";
import arrow from "@/public/images/kria/arrow.svg";
import cardFinal from "@/public/images/kria/card-final.png";
import cardV1 from "@/public/images/kria/card-v1.png";
import cardV2 from "@/public/images/kria/card-v2.png";
import competitorApp from "@/public/images/kria/competitor-app.png";
import competitorBudgetYourTrip from "@/public/images/kria/competitor-budget-your-trip.png";
import competitorPolarSteps from "@/public/images/kria/competitor-polar-steps.jpg";
import costOverview from "@/public/images/kria/hero-cost-overview.png";
import discussion from "@/public/images/kria/hero-discussion.png";
import expenseDetails from "@/public/images/kria/hero-expense-details.png";
import itinerary from "@/public/images/kria/hero-itinerary.png";
import tripPhotos from "@/public/images/kria/hero-trip-photos.png";
import line2 from "@/public/images/kria/line-2.svg";
import line3 from "@/public/images/kria/line-3.svg";
import line4 from "@/public/images/kria/line-4.svg";
import line5 from "@/public/images/kria/line-5.svg";
import line6 from "@/public/images/kria/line-6.svg";
import line7 from "@/public/images/kria/line-7.svg";
import logoBackpackr from "@/public/images/kria/logo-backpackr.jpg";
import logoBudgetYourTrip from "@/public/images/kria/logo-budget-your-trip.jpg";
import logoPolarSteps from "@/public/images/kria/logo-polar-steps.jpg";
import logoSpendTrip from "@/public/images/kria/logo-spendtrip.png";
import posterDetails from "@/public/images/kria/poster-details.png";
import posterDiscover from "@/public/images/kria/poster-discover.png";
import posterPost from "@/public/images/kria/poster-post.png";
import posterSaved from "@/public/images/kria/poster-saved.png";
import posterSocial from "@/public/images/kria/poster-social.png";
import screenAddExpense from "@/public/images/kria/screen-add-expense.png";
import screenReviewPost from "@/public/images/kria/screen-review-post.png";
import sketch1 from "@/public/images/kria/sketch-1.jpg";
import sketch2 from "@/public/images/kria/sketch-2.jpg";
import wireframeDiscover from "@/public/images/kria/wireframe-discover.png";
import wireframePost from "@/public/images/kria/wireframe-post.png";
import wireframeSearch from "@/public/images/kria/wireframe-search.png";

export const metadata: Metadata = {
  title: "Kria | Bode Cooper",
  description: "A social trip planner for sharing real adventures, and what they actually cost.",
};

const competitors = [
  { name: "Polar Steps", logo: logoPolarSteps, radius: "rounded-2xl" },
  { name: "Backpackr", logo: logoBackpackr, radius: "rounded-2xl" },
  { name: "Budget Your Trip", logo: logoBudgetYourTrip, radius: "rounded-2xl" },
  { name: "SpendTrip", logo: logoSpendTrip, radius: "rounded-lg" },
];

/**
 * Final design walkthroughs; the phone alternates sides. Each phone plays a screen
 * recording once `video` is set (put the .mp4 in public/videos/).
 */
const finalDesigns = [
  {
    title: "Search & Discover",
    text: "Find trips of interest through recommendation features tailored towards you, through popular destinations, or through searching locations",
    poster: posterDiscover,
    video: "/videos/kria-discover.mp4",
  },
  {
    title: "View Trip Details",
    text: "Find all the travel details you’d need when viewing a post. Look at overall cost as an individual or group, and look at a item by item breakdown of everything. Need more information? Ask about the trip in the discussion section at the bottom of the post.",
    poster: posterDetails,
    video: "/videos/kria-details.mp4",
  },
  {
    title: "Explore the Community",
    text: "Search and find friends and other travelers. View all your friend’s posts in one place, look at your profile to manage your followers and following",
    poster: posterSocial,
    video: "/videos/kria-social.mp4",
  },
  {
    title: "Recording Trips & Expenses",
    text: "Record your trip either after the fact or as you go. Each expense is recorded individually with as much or as little detail as you desire. Adjust privacy settings before posting the whole trip",
    poster: posterPost,
    video: "/videos/kria-post.mp4",
  },
  {
    title: "Saving Trips",
    text: "Save your favorite trips in a collection to easily view them later, and share your trip ideas with friends",
    poster: posterSaved,
    video: "/videos/kria-saved.mp4",
  },
];

export default function Kria() {
  return (
    <>
      <HeroCanvas
        gradient="bg-linear-to-t from-[#ff154e] to-[#fb7f9d]"
        lines={[
          { src: line2, x: 327, y: 199.51, w: 322.24, h: 79.97 },
          { src: line3, x: 317, y: 331.53, w: 353.35, h: 133.94, flipY: true },
          { src: line4, x: 704, y: 430.5, w: 266, h: 2, flipY: true },
          { src: line5, x: 712, y: 150.5, w: 250, h: 2, flipY: true },
          { src: line6, x: 936, y: 147.56, w: 290.48, h: 158.88, flipY: true },
          { src: line7, x: 962, y: 305.55, w: 264.43, h: 125.9 },
        ]}
        cards={[
          { src: costOverview, alt: "Kria cost overview card", x: 562, y: 21, w: 239.72, h: 302, radius: 12 },
          { src: discussion, alt: "Kria trip discussion thread", x: 562, y: 339, w: 239.98, h: 239, radius: 12 },
          { src: tripPhotos, alt: "Kria trip photo gallery", x: 834, y: 21, w: 240, h: 253, radius: 12 },
          { src: itinerary, alt: "Kria trip itinerary", x: 834, y: 290, w: 240.18, h: 283, radius: 12 },
          { src: expenseDetails, alt: "Kria itemized expense details", x: 1106, y: 21, w: 239.77, h: 506, radius: 12 },
        ]}
        phones={[
          {
            frame: { x: 70, y: 29.15, w: 296, h: 606.32 },
            screen: { src: kria1, alt: "Kria discover feed", x: 84.32, y: 38.7, w: 269.28, h: 587.23, radius: 25 },
          },
        ]}
      />

      <Column>
        <ProjectIntro
          title="Kria - The True Cost Of Travel"
          tags={["Product Design", "2026"]}
          summary="Designed a prototype of a mobile-first web app centered around sharing trips with others"
          attributes={[
            { label: "Timeline", value: "Oct 2026-Dec 2026" },
            { label: "Role", value: "Sole Contributor" },
            { label: "Skills", value: "User Research, Market Analysis, Design, Accessibility" },
            { label: "Tools", value: "Figma, Claude" },
          ]}
        />

        <Section title="At A Glance">
          <p>
            To allow everyday people who don’t have the freedom to spend whatever they want on a vacation to know
            exactly how much a trip will cost before they go on it. The market has no noticeable solution that has a
            browsable feed of real trips with the full itemized cost, so the objective was to create a product that
            fills this gap.
          </p>
          <GlanceCards
            cards={[
              {
                title: "Market Research",
                text: "Led user research with a Google Forms survey to learn how travelers plan and spend on their trips.",
              },
              {
                title: "Planning",
                text: "Turned survey results and competitor research into a primary persona and clear product priorities.",
              },
              {
                title: "Design & Prototyping",
                text: "Took the app from early wireframes and rough prototypes to polished, interactive screens in Figma.",
              },
              {
                title: "AI  Assistance",
                text: "Used Figma's AI to quickly prototype complex logic and Claude to explore design ideas for key components.",
              },
            ]}
          />
        </Section>

        <Callout>People looking to travel need a reliable way to see the true total cost of a trip.</Callout>

        <Section title="Market Research">
          <p>
            Through interviews I discovered that cost is centered around where people decide to travel to, and through
            a survey I found out what types of costs are unexpected for people while they travel.
          </p>

          <div className="flex flex-col gap-8 rounded-2xl bg-primary-transparent p-4 lg:flex-row">
            <div className="flex flex-1 flex-col justify-between gap-4">
              <div className="flex flex-col gap-4 rounded-2xl bg-card p-6">
                <h3 className="font-bold text-secondary">Competitors</h3>
                <ul className="flex flex-wrap gap-8">
                  {competitors.map(({ name, logo, radius }) => (
                    <li key={name} className="flex flex-col items-center gap-2">
                      {name}
                      <Image
                        src={logo}
                        alt={`${name} logo`}
                        sizes="96px"
                        className={`size-24 object-cover shadow-[0_4px_4px_#00000040] ${radius}`}
                      />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-4 rounded-2xl bg-card p-6">
                <h3 className="font-bold text-secondary">Strengths</h3>
                <p>
                  Social apps like Polar Steps have a great recording an sharing system. Cost oriented products are
                  good at laying out cost at specific locations
                </p>
              </div>
              <div className="flex flex-col gap-4 rounded-2xl bg-card p-6">
                <h3 className="font-bold text-secondary">The Gap</h3>
                <p>
                  No solution has a visual, browsable feed of real trips with the full itemized cost. Cost sites are
                  dry and only provide averages, social apps skip the money, and budget apps keep everything private
                </p>
              </div>
            </div>

            <div className="flex w-full flex-col overflow-clip rounded-2xl bg-card lg:w-[407px]">
              <div className="flex justify-between gap-4 px-8 py-4">
                <CroppedImage
                  src={competitorPolarSteps}
                  alt="Polar Steps app showing a trip route on a map"
                  crop={{ left: "-12.27%", top: "-6.67%", width: "125.97%", height: "113.29%" }}
                  sizes="160px"
                  className="aspect-[151/299] w-[151px] rounded-2xl"
                />
                <CroppedImage
                  src={competitorApp}
                  alt="Trip budgeting app showing spending for Lisbon"
                  crop={{ left: "-8.28%", top: "-2.82%", width: "116.88%", height: "106.79%" }}
                  sizes="150px"
                  className="aspect-[144/299] w-[144px] rounded-[20px]"
                />
              </div>
              <div className="p-4">
                <CroppedImage
                  src={competitorBudgetYourTrip}
                  alt="Budget Your Trip average daily cost table"
                  crop={{ left: "-2.78%", top: "-28.93%", width: "102.78%", height: "128.81%" }}
                  sizes="(min-width: 1024px) 380px, 90vw"
                  className="aspect-[396/243] w-full rounded-2xl"
                />
              </div>
            </div>
          </div>

          <Subsection title="Pain Points">
            <p>
              It’s difficult for travelers to get ideas on places to travel to based on travel length and cost alone
              (for example, a trip flying to the other side of the country could turn out to be cheaper overall than
              driving to a closer big city). It’s hard to get information about lesser known, but potentially more
              cost effective places just off of a google search alone. There’s also sparse information online about
              the full itemized cost of trips. It’s also harder to plan for unforeseen expenses until you’re already
              at the place and spending money.
            </p>
          </Subsection>
        </Section>
      </Column>

      {/* Planning: a dark band with its own (dark) contour map. */}
      <section className="flex flex-col gap-4 bg-black bg-[url(/images/page-background-dark.svg)] bg-size-[max(100%,1440px)_auto] bg-bottom bg-no-repeat px-6 py-8 text-body text-white lg:px-32">
        <h2 className="font-bold">Planning</h2>
        <p>
          I wanted the app to assist with the gap travelers have with figuring out cost but also help aid in their
          ideation process of traveling.
        </p>
        <div className="grid grid-cols-[533.67fr_643fr] gap-2">
          <CroppedImage
            src={sketch1}
            alt="Hand-drawn sketches of Kria's home and trip screens"
            crop={{ left: "-21.67%", top: "-1.54%", width: "129.56%", height: "143.99%" }}
            sizes="(min-width: 1440px) 540px, 45vw"
            className="aspect-[533.67/640]"
          />
          <CroppedImage
            src={sketch2}
            alt="Hand-drawn sketches of Kria's discover and search screens"
            crop={{ left: "-11.39%", top: "-7.55%", width: "113.53%", height: "152.03%" }}
            sizes="(min-width: 1440px) 650px, 55vw"
            className="aspect-[643/640]"
          />
        </div>
        <p>
          Interviews showed that assisting people with the ideation process and referring to the entire cost of a
          trip could prove to be helpful to travelers, so I prioritized search and discovery for posts.
        </p>
        <div className="grid grid-cols-3 gap-4">
          <Image src={wireframeDiscover} alt="Wireframe of the discover feed" sizes="(min-width: 1440px) 393px, 30vw" />
          <Image src={wireframeSearch} alt="Wireframe of search results" sizes="(min-width: 1440px) 393px, 30vw" />
          <Image src={wireframePost} alt="Wireframe of the trip post form" sizes="(min-width: 1440px) 393px, 30vw" />
        </div>
        <p>
          Through the survey I also discovered how important unexpected costs are, which is why I aimed to make the
          descriptions of each post as detailed and transparent as possible, and allow the users the ability to
          record as much information as they wanted to.
        </p>
      </section>

      <Column>
        <Section title="Feedback & Iteration">
          {/* Cards are exported with their drop shadow (8px around), so pull them back by -m-2. */}
          <div className="flex flex-col items-center w-full gap-4 self-center rounded-2xl bg-primary-transparent p-4 lg:max-w-[1134px] lg:flex-row">
            <Image src={cardV1} alt="First trip card design: photo, title and price" className="-m-2 w-[316px] max-w-none" />
            <Image src={arrow} alt="" className="min-w-0 flex-1 max-lg:hidden" />
            <Image src={cardV2} alt="Second trip card design with date, stats and a cost breakdown bar" className="-m-2 w-[316px] max-w-none" />
            <Image src={arrow} alt="" className="min-w-0 flex-1 max-lg:hidden" />
            <Image src={cardFinal} alt="Final trip card design with rating, stats and price per person and per day" className="-m-2 w-[316px] max-w-none" />
          </div>
          <p>
            Through feedback and iteration, I learned that the post thumbnail was originally way too simple, and then
            too busy. The date in the top left corner was confusing to new users, and the cost allocations at the
            bottom of the card wasn’t going to provide additional information that would help inform the user on
            whether to click on the trip or not. The final design gives all the helpful information the user needs in
            a simple and concise manner.
          </p>
          <div className="flex flex-col gap-16 lg:flex-row lg:items-start">
            <div className="flex flex-1 flex-col items-center gap-4">
              <Image src={screenAddExpense} alt="Kria Add Expense screen" className="max-w-full" />
              <p>
                One aspect of the app that I kept coming back to in order to get it right was how a user would log
                and record a trip. Originally in my low-fidelity wireframes I had assumed that a user would navigate
                to each category and log their expenses there. I realized after feedback and thinking through how a
                user would use the app as a whole that this wasn’t practical, and instead opted to have every expense
                logged in one place, where a user can decide the category as they are logging it
              </p>
            </div>
            <div className="flex flex-1 flex-col items-center gap-4">
              <Image src={screenReviewPost} alt="Kria Review & Post screen with visibility options" className="max-w-full" />
              <p>
                Results from the survey has emphasized privacy and view settings. 56% of participants said they’d be
                comfortable sharing their cost information publicly, and 57% of the group that wasn’t comfortable said
                that posting their cost information anonymously would make them much more comfortable. I made sure
                that this was reflected in the final page before a user posts a trip, to appeal to those who want to
                contribute to the app but would rather stay anonymous.
              </p>
            </div>
          </div>
        </Section>

        <Section title="Final Designs">
          <div className="flex flex-col gap-16 lg:gap-0">
            {finalDesigns.map(({ title, text, poster, video }, i) => (
              <div
                key={title}
                // Rows overlap by 96px on desktop so the phones zig-zag, as in Figma.
                className={`flex flex-col items-center gap-8 lg:gap-32 lg:not-last:-mb-24 ${i % 2 ? "lg:flex-row-reverse" : "lg:flex-row"}`}
              >
                <PhoneVideo poster={poster} video={video} label={`Kria: ${title}`} />
                <div className="flex flex-1 flex-col gap-4">
                  <h3 className="font-bold text-secondary">{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Learned>
          From this project I was able to really improve upon how a user navigates through an app that the experience
          and responsiveness they get from it. I also learned a lot about accessibility and understanding the idea
          about information in a condensed way through colors and icons.
        </Learned>

        <Section title="Next Steps">
          <div>
            <p>There is a lot to flesh out before this app is close to production ready.</p>
            <ul className="list-disc ps-[60px]">
              <li>Adding filters for search results</li>
              <li>
                Finalizing the “Record Everything” option. Right now it just takes you to the add expense page, but
                that page should have a user keep logging and go to the review page as one cohesive flow
              </li>
              <li>
                Adding a trip drafts section. The website needs a way to view the intermediate state a trip has
                between it being created and it posted. (potentially having multiple trips at a time?)
              </li>
              <li>Adding a full gallery section for each individual post. Also enlarging an image when its clicked</li>
              <li>Adding a notifications page, so a user can quickly access discussions, and follow activities</li>
              <li>Adding support for different types of currency</li>
            </ul>
            <p>
              This and overall polish would be needed to start real development. Once that is completed it will need
              excessive user testing and data to populate the app to make it enjoyable to use. A running idea is to
              try to receive funding, which could go to paying travelers to record their trips on the website.
            </p>
          </div>
        </Section>
      </Column>
    </>
  );
}
