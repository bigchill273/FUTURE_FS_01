import { Button } from "@/components/Button";
import { FiArrowRight, FiChevronDown, FiDownload } from "react-icons/fi";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import {
  PERSONAL_INFO,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
} from "@/lib/constants";
import {
  SiBun,
  SiExpress,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { TypeAnimation } from "react-type-animation";

const skillIcons: Record<string, IconType> = {
  react: SiReact,
  FileCode: SiTypescript,
  Zap: SiJavascript,
  Nextjs: SiNextdotjs,
  Palette: SiTailwindcss,
  Server: SiNodedotjs,
  Layers: SiExpress,
  Network: SiPostman,
  Database: SiMongodb,
  supabase: SiSupabase,
  Boxes: SiPostgresql,
  GitBranch: SiGit,
  Cpu: SiVite,
  Bun: SiBun,
};

export const Hero = () => {
  const sequence = PERSONAL_INFO.typedText.flatMap((item) => [item, 1500]);
  const tickerSkills = [...SKILL_CATEGORIES, ...SKILL_CATEGORIES];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Bg */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Hero image"
          className="w-full h-full object-cover opacity-40"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/80 to-background" />
      </div>

      {/* Green Dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full opacity-60 "
            style={{
              backgroundColor: "#5b5fdd",
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `slow-drift ${
                15 + Math.random() * 20
              }s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-5 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-13 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8 justify-self-center lg:justify-self-start">
            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight animate-fade-in animation-delay-100">
                Building{" "}
                <TypeAnimation
                  className="text-primary"
                  sequence={sequence}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                />
                <br />
                applications with
                <br />
                <span className="font-serif italic font-normal text-white">
                  Precision.
                </span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg animate-fade-in animation-delay-200">
                Hey, I'm
                <code className="font-medium">
                  {" "}
                  &lt;{PERSONAL_INFO.name} /&gt;{" "}
                </code>
                {PERSONAL_INFO.shortBio}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-delay-300">
              <Button href="/#contact" size="lg">
                Contact Me <FiArrowRight className="w-5 h-5" />
              </Button>
              <AnimatedBorderButton>
                <FiDownload className="w-5 h-5" />
                View CV
              </AnimatedBorderButton>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 animate-fade-in animation-delay-400">
              <span className="text-sm text-muted-foreground">Find me: </span>
              {SOCIAL_LINKS.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  aria-label={social.name}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  <social.iconName className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          {/* Right Column - Profile Image */}
          <div className="relative animate-fade-in animation-delay-300">
            {/* Profile Image */}
            <div className="relative max-w-md mx-auto">
              <div
                className="absolute inset-0 
              rounded-3xl bg-linear-to-br 
              from-primary/30 via-transparent 
              to-primary/10 blur-2xl animate-pulse"
              />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src={PERSONAL_INFO.avatarUrl}
                  alt={PERSONAL_INFO.name}
                  className="w-full aspect-4/5 object-cover rounded-2xl"
                  loading="lazy"
                />

                {/* Floating Badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse" />
                    <span className="w- text-sm font-medium">
                      Available for work
                    </span>
                  </div>
                </div>
                {/* Stats Badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-delay-500">
                  <div className="text-2xl font-bold text-primary">2+</div>
                  <div className="text-xs text-muted-foreground">
                    Years Exp.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mt-20 animate-fade-in animation-delay-600">
          <p className="text-md text-muted-foreground mb-6 text-center">
            Preferred Tools & Technologies
          </p>
          <div className="relative overflow-hidden">
            <div
              className="absolute left-0 top-0 bottom-0 w-32
             bg-linear-to-r from-background to-transparent z-10"
            />
            <div
              className="absolute right-0 top-0 bottom-0 w-32
             bg-linear-to-l from-background to-transparent z-10"
            />
            <div className="flex w-max animate-marquee">
              {tickerSkills.map((skill, idx) => {
                const SkillIcon = skillIcons[skill.icon];

                return (
                  <div
                    key={`${skill.name}-${idx}`}
                    className="flex shrink-0 items-center gap-3 px-8 py-4 text-muted-foreground/50"
                  >
                    <SkillIcon aria-hidden="true" className="h-5 w-5" />
                    <span className="text-xl font-semibold">{skill.name}</span>
                  </div>
                );
              })}
            </div>
            <div
              aria-hidden="true"
              className="skill-marquee-highlight pointer-events-none absolute inset-0 z-10 overflow-hidden"
            >
              <div className="flex w-max animate-marquee">
                {tickerSkills.map((skill, idx) => {
                  const SkillIcon = skillIcons[skill.icon];

                  return (
                    <div
                      key={`${skill.name}-${idx}`}
                      className="flex shrink-0 items-center gap-3 px-8 py-4"
                    >
                      <SkillIcon className="h-5 w-5 text-primary" />
                      <span className="text-xl font-semibold text-transparent">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
      animate-fade-in animation-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <FiChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
};
