import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";

import {
  Callout,
  Column,
  GlanceCards,
  Learned,
  ProjectIntro,
  Section,
  Subsection,
} from "@/app/components/case-study/CaseStudy";
import HeroCanvas from "@/app/components/case-study/HeroCanvas";
import PhoneVideo from "@/app/components/case-study/PhoneVideo";
import secondWind1 from "@/public/images/second-wind-1.png";
import secondWind2 from "@/public/images/second-wind-2.png";
import secondWind3 from "@/public/images/second-wind-3.png";
import homeAfter from "@/public/images/second-wind/home-after.png";
import homeBefore from "@/public/images/second-wind/home-before.png";
import line2 from "@/public/images/second-wind/line-2.svg";
import line3 from "@/public/images/second-wind/line-3.svg";
import posterEvents from "@/public/images/second-wind/poster-events.png";
import posterHome from "@/public/images/second-wind/poster-home.png";
import posterSearch1 from "@/public/images/second-wind/poster-search-1.png";
import posterSearch2 from "@/public/images/second-wind/poster-search-2.png";
import posterStudy1 from "@/public/images/second-wind/poster-study-1.png";
import posterStudy2 from "@/public/images/second-wind/poster-study-2.png";
import posterStudy3 from "@/public/images/second-wind/poster-study-3.png";
import posterUpload1 from "@/public/images/second-wind/poster-upload-1.png";
import posterUpload2 from "@/public/images/second-wind/poster-upload-2.png";
import sketch from "@/public/images/second-wind/sketch.png";
import wireframeHome from "@/public/images/second-wind/wireframe-home.png";
import wireframeSearch from "@/public/images/second-wind/wireframe-search.png";
import wireframeStudy from "@/public/images/second-wind/wireframe-study.png";

export const metadata: Metadata = {
  title: "Second Wind | Bode Cooper",
  description: "A study companion that turns lecture notes into scheduled review sessions.",
};

type Clip = { poster: StaticImageData; video?: string };

/**
 * Final design walkthroughs. Each phone plays a screen recording once `video` is set
 * (put the .mp4 in public/videos/, e.g. video: "/videos/second-wind-home.mp4").
 */
const finalDesigns: { title: string; text: string; clips: Clip[] }[] = [
  {
    title: "Home",
    text: "Immediately see your upcoming events, and begin reviewing or revising notes",
    clips: [{ poster: posterHome }],
  },
  {
    title: "Search & Annotate Notes",
    text: "Search through your notes by tags, titles, class or content. Annotate your notes as your learning progresses",
    clips: [{ poster: posterSearch1 }, { poster: posterSearch2 }],
  },
  {
    title: "Study Notes",
    text: "Use your notes to understand and cement the topic in your head by reviewing generated questions off of the content",
    clips: [{ poster: posterStudy1 }, { poster: posterStudy2 }, { poster: posterStudy3 }],
  },
  {
    title: "Upload Notes",
    text: "Upload your notes from either your camera roll or from files saved on your phone. Assign them to a class, add tags, and set up reoccurring reminders to review them",
    clips: [{ poster: posterUpload1 }, { poster: posterUpload2 }],
  },
  {
    title: "Manage Events",
    text: "View and manage your full list of study events and exams",
    clips: [{ poster: posterEvents }],
  },
];

const wireframes = [
  { src: wireframeHome, alt: "Wireframe of the home screen with today's tasks" },
  { src: wireframeSearch, alt: "Wireframe of the notes search screen" },
  { src: wireframeStudy, alt: "Wireframe of a study question screen" },
];

export default function SecondWind() {
  return (
    <>
      <HeroCanvas
        gradient="bg-linear-to-t from-[#1082be] to-[#82d4ff]"
        lines={[
          { src: line2, x: 327, y: 278.52, w: 422.26, h: 112.97, flipY: true },
          { src: line3, x: 826, y: 389.5, w: 283, h: 2, flipY: true },
        ]}
        phones={[
          {
            frame: { x: 70, y: 29.15, w: 296, h: 606.32 },
            screen: { src: secondWind2, alt: "Second Wind home screen", x: 84.32, y: 38.7, w: 269.28, h: 587.23, radius: 25 },
            crop: { left: "-0.36%", top: "-1.83%", width: "100%", height: "101%" },
          },
          {
            frame: { x: 627, y: 148, w: 244.83, h: 501.5 },
            screen: { src: secondWind1, alt: "Second Wind notes list", x: 638.85, y: 155.9, w: 222.73, h: 485.7, radius: 29 },
          },
          {
            frame: { x: 1025, y: 148, w: 244.83, h: 501.5 },
            screen: { src: secondWind3, alt: "Second Wind note view", x: 1036.85, y: 155.9, w: 222.73, h: 485.7, radius: 29 },
          },
        ]}
      />

      <Column>
        <ProjectIntro
          title="Second Wind - Giving Notes a Second Life"
          tags={["Product Design", "2026"]}
          summary="Designed a prototype of a mobile app centered around students getting more out of their notes"
          attributes={[
            { label: "Timeline", value: "Sep 2026-Oct 2026" },
            { label: "Role", value: "Sole Contributor" },
            { label: "Skills", value: "User Research, Design & Prototyping" },
            { label: "Tools", value: "Figma, Claude" },
          ]}
        />

        <Section title="At A Glance">
          <p>
            The aim of the app is to encourage students to consistently revisit their notes to review and critique
            them in order to improve their understanding of the topic
          </p>
          <GlanceCards
            cards={[
              {
                title: "Product Research",
                text: "Led the initial research to shape the app's direction and core features.",
              },
              { title: "Design", text: "Took the app from preliminary concepts to a finished final design." },
              {
                title: "Feedback & Iteration",
                text: "Gathered feedback from others throughout the process and used it to refine the design.",
              },
              {
                title: "AI Support For Visuals",
                text: "Used AI only for supporting details like the background and the tips on note thumbnails, not for building the app itself.",
              },
            ]}
          />
        </Section>

        <Callout>
          College and university students want something to give greater life to their notes and course material so
          they can retain information better and perform better on their exams
        </Callout>

        <Section title="Market Research">
          <p>
            Through interviews I discovered that the problem with a lot of student’s study habits now is that they can
            record information well but retention quickly declines after the information is taught. Students rarely
            have personal habits to go back and look over notes and course material, and when they do it is because
            of homework or exams.
          </p>
          <Subsection title="Pain Points">
            <p>
              Students wish to develop good habits on consistently reviewing notes throughout the semester. They also
              wish to have notes written in phrases that they understand, not just information regurgitated by the
              professor.
            </p>
          </Subsection>
          <Subsection title="Target Audience">
            <p>
              The target customer for this product is mainly university students, especially those that aren’t as
              good at habit forming and organization who could really benefit from this tool.
            </p>
          </Subsection>
        </Section>

        <Section title="Planning">
          <div className="flex flex-col items-center gap-4 lg:flex-row">
            <Image
              src={sketch}
              alt="Hand-drawn sketches of Second Wind's home, search and study screens"
              sizes="(min-width: 1024px) 483px, 100vw"
              className="aspect-[483/645] w-full object-cover drop-shadow-[2px_4px_5px_#00000040] lg:w-[483px]"
            />
            <p className="flex-1">
              An early design element that made its way into the final product was giving the user the ability to add
              recurring events in order to encourage them to come back to the app to study and review their past
              notes. Otherwise, a lot of my initial mockups I had changed due to feedback and iteration from learning
              more about design.
            </p>
          </div>
        </Section>
      </Column>

      {/* Mid-fidelity wireframes. Each export includes its 8px drop shadow, hence -m-2. */}
      <section className="flex flex-wrap justify-center gap-4 bg-primary-transparent px-6 py-8">
        {wireframes.map(({ src, alt }) => (
          <Image key={alt} src={src} alt={alt} className="-m-2 w-[323px] max-w-[calc(100%+1rem)]" />
        ))}
      </section>

      <Column>
        <Section title="Feedback & Iteration">
          <p>
            After receiving feedback, I realized that my initial designs were too busy and directionless. I had
            originally wanted to put most of the high level information all in the home page so a user could see
            everything in one view. I came to realize after feedback that this made users confused and didn’t know
            what to do with all the information, so instead I opted for a much simpler menu, with a large button to
            start a review and a short list of upcoming events the user should know about.
          </p>
          <div className="flex flex-wrap justify-evenly gap-8">
            {[
              { label: "Before", src: homeBefore, alt: "Original home screen with a task list, events and calendar" },
              { label: "After", src: homeAfter, alt: "Simplified home screen with a review button and upcoming events" },
            ].map(({ label, src, alt }) => (
              <figure key={label} className="flex flex-col items-center gap-4">
                <figcaption className="font-bold text-secondary">{label}</figcaption>
                <Image src={src} alt={alt} className="-m-2 max-w-[calc(100%+1rem)]" />
              </figure>
            ))}
          </div>
        </Section>

        <Section title="Final Designs">
          {finalDesigns.map(({ title, text, clips }, i) => (
            <div key={title} className="flex flex-col gap-4">
              <Subsection title={title}>
                <p>{text}</p>
              </Subsection>
              <div className={`flex flex-wrap justify-evenly gap-8 ${i === 0 ? "pt-12" : ""}`}>
                {clips.map(({ poster, video }, j) => (
                  <PhoneVideo
                    key={j}
                    poster={poster}
                    video={video}
                    label={`Second Wind: ${title}${clips.length > 1 ? ` (${j + 1} of ${clips.length})` : ""}`}
                  />
                ))}
              </div>
            </div>
          ))}
        </Section>

        <Learned prototype="https://www.figma.com/design/eVgJSc4gvXigC3RFz8FuFq/Project-1---Bode-Cooper?node-id=201-835&t=F5HaAczd6lYGH88X-1">
          I really took away how to display information and how to deal with too much on a page or too little. I was
          able to develop a better sense of how each page serves a purpose, it doesn’t do too much at once or not
          enough, making the user do just enough to achieve the desired result.
        </Learned>

        <Section title="Next Steps">
          <p>
            If I were to continue this project, I would first polish the app and make it more intuitive for the user.
            A calendar view for all the events would make it easier for the user to see the timeline of their tasks. A
            main selling point of the app on top of manually reviewing and annotating notes is to assist in the
            studying of the information in a student’s notes. While the concept is currently there, there is a lot of
            logic that needs to be hashed out such as how a student’s notes are converted to questions and how they
            can select what questions to turn their notes into (free response, multiple choice, vocab/flashcards).
          </p>
        </Section>
      </Column>
    </>
  );
}
