import Head from "next/head";
import { Space_Grotesk } from "next/font/google";
import AppIcon from "@/components/AppIcon";
import IconStack from "@/components/IconStack";
import ProfilePortrait from "@/components/ProfilePortrait";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const projects = [
  {
    label: "reactify",
    description: "Music streaming app",
    href: "https://spotify.juliansngr.dev/",
    src: "/images/reactify-icon.webp",
  },
  {
    label: "leihweise",
    description: "Rentable equipment marketplace",
    href: "https://leihweise.juliansngr.dev/",
    src: "/images/leihweise-icon.webp",
  },
  {
    label: "tekkmekk",
    description: "Music festival",
    href: "https://www.instagram.com/tekkmekk.festival/",
    src: "/images/tekkmekk-icon.webp",
  },
  {
    label: "producer academy",
    description: "Music production school",
    href: "https://produceracademy.net/",
    src: "/images/producer-academy-icon.webp",
  },
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Julian Dürr — Entrepreneur, designer & developer</title>
        <meta
          name="description"
          content="Entrepreneur from Cologne, Germany, working in textile printing. Full-stack development, graphic design, SEO & marketing. Currently building Printwerk Leverkusen and Streamwear."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className={`${spaceGrotesk.className} portfolio`}>
        <main className="portfolio-content">
          <header className="intro">
            <div className="intro-greeting">
              <h1>
                Hi, my name is{" "}
                <span className="name-with-portrait">
                  <strong>Julian</strong>
                  <ProfilePortrait />
                </span>
              </h1>
            </div>
            <p className="intro-headline">
              I build brands, print ideas
              <br className="intro-break" /> & make things happen.
            </p>
            <p className="intro-description">
              I&apos;m 25, an entrepreneur from Cologne, Germany, building a
              business in textile printing and bringing ideas to life. My toolkit
              spans full-stack development, graphic design, SEO, marketing & a
              little bit of everything.
            </p>
          </header>

          <section className="project-section current-projects" aria-labelledby="current-heading">
            <h2 id="current-heading" className="section-heading">
              <span className="status-dot" aria-hidden="true" />
              Currently working on
            </h2>
            <IconStack className="featured-projects">
              <AppIcon
                href="https://printwerk-leverkusen.de/"
                src="/images/printwerk-icon.webp"
                label="Printwerk Leverkusen"
                description="Textile printing & design"
                featured
              />
              <AppIcon
                href="https://streamwear.shop/"
                src="/images/streamwear-icon.webp"
                label="Streamwear"
                description="Merchandise & e-commerce"
                featured
              />
            </IconStack>
            <p className="touch-hint">Tap to explore · tap again to visit</p>
          </section>

          <section className="project-section past-projects" aria-labelledby="projects-heading">
            <h2 id="projects-heading" className="section-heading">
              A few other things I&apos;ve built
            </h2>
            <IconStack className="other-projects">
              {projects.map((project) => (
                <AppIcon key={project.label} {...project} />
              ))}
            </IconStack>
          </section>

          <footer className="contact" aria-labelledby="contact-heading">
            <h2 id="contact-heading" className="section-heading">
              Feel free to contact me via
            </h2>
            <IconStack className="contact-icons">
              <AppIcon
                href="https://www.linkedin.com/in/julian-d%C3%BCrr/"
                src="/images/linkedin-icon.webp"
                label="LinkedIn"
                description="Julian Dürr"
              />
              <AppIcon
                href="mailto:julian@streamwear.shop"
                src="/images/mail-icon.webp"
                label="Email"
                description="julian@streamwear.shop"
              />
              <AppIcon
                href="https://www.instagram.com/julian.sngr/"
                src="/images/instagram-icon.webp"
                label="Instagram"
                description="@julian.sngr"
              />
              <AppIcon
                href="https://discord.com/users/553144882575835138"
                src="/images/discord-icon.webp"
                label="Discord"
                description="Chat with me on Discord"
              />
            </IconStack>
          </footer>
        </main>
      </div>
    </>
  );
}
