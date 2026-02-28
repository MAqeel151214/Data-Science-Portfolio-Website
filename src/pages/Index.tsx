import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getFeaturedCaseStudies } from "@/content/caseStudies";
import { ArrowRight, TrendingUp, Sparkles } from "lucide-react";
import ParticleField from "@/components/motion/ParticleField";
import SpotlightCard from "@/components/motion/SpotlightCard";
import ScrollReveal from "@/components/motion/ScrollReveal";
import TiltCard from "@/components/motion/TiltCard";
import TextScramble from "@/components/motion/TextScramble";
import TechMarquee from "@/components/ui/TechMarquee";
import StatsStrip from "@/components/ui/StatsStrip";
import StatusPulse from "@/components/ui/StatusPulse";
import { motion } from "framer-motion";

const Index = () => {
  const featured = getFeaturedCaseStudies();

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden">
        {/* Animated particle network background */}
        <div className="absolute inset-0">
          <ParticleField particleCount={50} connectionDistance={130} speed={0.25} />
        </div>

        {/* Animated gradient orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.div
            className="absolute -left-32 -top-32 h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl"
            animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-primary/5 blur-3xl"
            animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <SpotlightCard
          className="container flex min-h-[90vh] flex-col items-center justify-center py-32 text-center md:py-48"
          spotlightColor="rgba(120,119,198,0.06)"
          spotlightSize={700}
        >
          <div className="max-w-5xl space-y-10">
            <ScrollReveal delay={0.1}>
              <div className="flex items-center justify-center gap-3">
                <Badge variant="secondary" className="rounded-full px-4 py-1.5 text-sm font-medium uppercase tracking-wider">
                  <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                  Data Narrative Studio
                </Badge>
                <StatusPulse />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <h1 className="text-balance font-serif text-6xl font-extrabold leading-[0.9] tracking-tighter text-primary sm:text-7xl md:text-8xl lg:text-9xl">
                <TextScramble text="Building decision systems for measurable impact." speed={25} delay={400} />
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.35}>
              <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl/relaxed lg:text-2xl/relaxed">
                I turn messy data into clear strategic advantages. Editorial deep dives into ROI, modeling strategy, and engineering rigor.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.45}>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button asChild size="lg" className="group h-14 rounded-full px-10 text-lg font-semibold shadow-lg shadow-primary/20 transition-all hover:scale-105 hover:shadow-primary/30">
                  <Link to="/work">
                    View Selected Work <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-14 rounded-full border-2 px-10 text-lg font-medium hover:bg-secondary">
                  <Link to="/about">About Me</Link>
                </Button>
              </div>
            </ScrollReveal>

            {/* Scroll indicator */}
            <ScrollReveal delay={0.6}>
              <motion.div
                className="flex flex-col items-center gap-2 pt-8"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-xs font-medium uppercase tracking-widest text-muted-foreground/50">Scroll to explore</span>
                <div className="h-8 w-[1px] bg-gradient-to-b from-muted-foreground/30 to-transparent" />
              </motion.div>
            </ScrollReveal>
          </div>
        </SpotlightCard>
      </section>

      {/* ── Tech Stack Marquee ── */}
      <section className="border-y border-border/30 bg-secondary/10 py-8">
        <ScrollReveal>
          <TechMarquee />
        </ScrollReveal>
      </section>

      {/* ── Stats Strip ── */}
      <section className="container py-20 md:py-28">
        <ScrollReveal>
          <StatsStrip />
        </ScrollReveal>
      </section>

      {/* ── Selected Work Section ── */}
      <section className="container pb-32">
        <ScrollReveal>
          <div className="mb-16 flex items-end justify-between">
            <div>
              <h2 className="font-serif text-4xl font-bold tracking-tighter md:text-5xl">
                Selected Work
              </h2>
              <p className="mt-4 text-xl text-muted-foreground">
                Recent case studies and technical deep dives.
              </p>
            </div>
            <Button asChild variant="ghost" className="hidden rounded-full sm:flex">
              <Link to="/work">View all case studies &rarr;</Link>
            </Button>
          </div>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((cs, idx) => (
            <ScrollReveal key={cs.slug} delay={idx * 0.1}>
              <TiltCard>
                <Link to={`/work/${cs.slug}`} className="group block h-full">
                  <Card className="h-full overflow-hidden rounded-2xl border-none bg-secondary/30 transition-all duration-300 hover:bg-secondary/60 hover:shadow-xl hover:shadow-secondary/20">
                    <CardHeader className="space-y-4 p-8 pb-4">
                      <div className="flex flex-wrap gap-2">
                        {cs.tags.slice(0, 2).map((t) => (
                          <Badge key={t} variant="background" className="rounded-full bg-background/80 px-3 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground backdrop-blur-sm">
                            {t}
                          </Badge>
                        ))}
                      </div>
                      <CardTitle className="font-serif text-3xl font-bold leading-tight tracking-tight text-primary group-hover:text-primary">
                        {cs.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6 p-8 pt-2">
                      <p className="text-base leading-relaxed text-muted-foreground/80 line-clamp-3">
                        {cs.subtitle}
                      </p>
                      <div className="grid grid-cols-1 gap-4 rounded-xl bg-background/50 p-4 backdrop-blur-sm">
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Impact</p>
                          <div className="flex items-center gap-2 text-lg font-bold text-primary">
                            <TrendingUp className="h-5 w-5 text-green-600" />
                            {cs.hook.roiHeadline}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground/50 transition-colors group-hover:text-primary">
                        <span>Read case study</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </TiltCard>
            </ScrollReveal>
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:hidden">
          <Button asChild variant="outline" className="w-full rounded-full">
            <Link to="/work">View all case studies</Link>
          </Button>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="relative overflow-hidden border-t border-border/30">
        <SpotlightCard className="container py-24 text-center md:py-32" spotlightColor="rgba(120,119,198,0.05)">
          <ScrollReveal>
            <h2 className="mx-auto max-w-3xl font-serif text-4xl font-extrabold tracking-tighter text-primary md:text-6xl">
              Let's build something that holds up in a room.
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
              Whether it's a forecasting system, an evaluation harness, or a strategic memo—I ship work you can defend.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button asChild size="lg" className="group h-14 rounded-full px-10 text-lg font-semibold shadow-lg shadow-primary/20">
                <Link to="/contact">
                  Get in Touch <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 rounded-full border-2 px-10 text-lg">
                <Link to="/resume">View Resume</Link>
              </Button>
            </div>
          </ScrollReveal>
        </SpotlightCard>
      </section>
    </main>
  );
};

export default Index;
