import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import ScrollReveal from "@/components/motion/ScrollReveal";
import SpotlightCard from "@/components/motion/SpotlightCard";
import { motion } from "framer-motion";
import { Send, Github, Linkedin, Mail, Loader2 } from "lucide-react";
import { useState } from "react";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Max 100 characters"),
  email: z.string().trim().email("Enter a valid email").max(255, "Max 255 characters"),
  subject: z.string().trim().min(1, "Subject is required").max(140, "Max 140 characters"),
  message: z.string().trim().min(1, "Message is required").max(2000, "Max 2000 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;

const SOCIALS = [
  { href: "#", icon: Github, label: "GitHub", handle: "@MAqeel151214" },
  { href: "#", icon: Linkedin, label: "LinkedIn", handle: "Connect" },
  { href: "mailto:hello@example.com", icon: Mail, label: "Email", handle: "hello@example.com" },
];

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
    mode: "onBlur",
  });

  const onSubmit = async (values: ContactValues) => {
    setIsSubmitting(true);
    setSubmitMessage("Opening email client...");

    // Artificial delay to show loading state and allow screen reader announcement
    await new Promise((resolve) => setTimeout(resolve, 800));

    const { name, email, subject, message } = values;
    const to = "hello@example.com";
    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");
    const href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    toast({
      title: "Opening email client...",
      description: "If nothing happens, please email hello@example.com directly.",
    });

    setIsSubmitting(false);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Screen reader announcement for submission status */}
      <div aria-live="polite" className="sr-only">
        {submitMessage}
      </div>
      <header className="relative overflow-hidden border-b border-border/40 bg-secondary/20">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/[0.03] via-transparent to-primary/[0.02]" />
        <div className="container relative py-24 md:py-32">
          <div className="max-w-4xl space-y-8">
            <ScrollReveal>
              <Badge variant="secondary" className="rounded-full bg-background px-4 py-1.5 text-sm font-medium uppercase tracking-wider text-foreground">Contact</Badge>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h1 className="text-balance font-serif text-5xl font-extrabold tracking-tighter text-primary md:text-7xl">Say hello.</h1>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="max-w-2xl text-pretty text-xl leading-relaxed text-muted-foreground">
                If you're reaching out about a project, tell me the decision you're trying to make, the constraints, and what "good" looks like.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </header>

      <section className="container py-16 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[1fr,360px]">
          <ScrollReveal>
            <div className="min-w-0">
              <SpotlightCard className="rounded-3xl" spotlightColor="rgba(120,119,198,0.04)">
                <Card className="rounded-3xl border-none bg-secondary/30 shadow-sm">
                  <CardHeader className="p-8 pb-4">
                    <CardTitle className="font-serif text-2xl font-bold tracking-tight">Write a note</CardTitle>
                  </CardHeader>
                  <CardContent className="p-8 pt-4">
                    <Form {...form}>
                      <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
                        <div className="grid gap-6 sm:grid-cols-2">
                          <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-base font-medium">Name</FormLabel>
                                <FormControl>
                                  <Input className="h-12 rounded-xl bg-background border-border/50 transition-shadow focus:shadow-md focus:shadow-primary/5" autoComplete="name" placeholder="Your name" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-base font-medium">Email</FormLabel>
                                <FormControl>
                                  <Input className="h-12 rounded-xl bg-background border-border/50 transition-shadow focus:shadow-md focus:shadow-primary/5" autoComplete="email" inputMode="email" placeholder="you@company.com" {...field} />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>

                        <FormField
                          control={form.control}
                          name="subject"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-base font-medium">Subject</FormLabel>
                              <FormControl>
                                <Input className="h-12 rounded-xl bg-background border-border/50 transition-shadow focus:shadow-md focus:shadow-primary/5" placeholder="What are you working on?" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel className="text-base font-medium">Message</FormLabel>
                              <FormControl>
                                <Textarea className="min-h-[160px] rounded-xl bg-background border-border/50 resize-y transition-shadow focus:shadow-md focus:shadow-primary/5" placeholder="Context, constraints, timeline, and the decision…" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />

                        <div className="flex flex-wrap items-center gap-4 pt-2">
                          <Button type="submit" size="lg" className="group rounded-full px-8 text-base" disabled={isSubmitting}>
                            {isSubmitting ? (
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            ) : (
                              <Send className="mr-2 h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            )}
                            {isSubmitting ? "Opening..." : "Open email client"}
                          </Button>
                          <Button asChild variant="outline" size="lg" className="rounded-full border-2 px-8 text-base" disabled={isSubmitting}>
                            <a href="mailto:hello@example.com">Email directly</a>
                          </Button>
                        </div>
                        <p className="text-sm text-muted-foreground/80">
                            This form opens your default email app—nothing is stored on this server.
                        </p>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              </SpotlightCard>
            </div>
          </ScrollReveal>

          <aside className="min-w-0">
            <div className="sticky top-24 space-y-8">
              <ScrollReveal direction="right">
                <Card className="rounded-3xl border-none bg-background shadow-lg shadow-secondary/20 overflow-hidden">
                  <CardHeader className="p-8 pb-4">
                    <CardTitle className="font-serif text-lg font-bold">Connect</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 p-8 pt-4">
                    {SOCIALS.map((s, idx) => (
                      <div key={s.label}>
                        <motion.a
                          href={s.href}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center gap-3 rounded-xl p-3 -mx-3 transition-colors hover:bg-secondary/50"
                          whileHover={{ x: 4 }}
                          onClick={s.href === "#" ? (e) => e.preventDefault() : undefined}
                        >
                          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/5 text-primary transition-colors group-hover:bg-primary/10">
                            <s.icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-foreground">{s.label}</div>
                            <div className="text-xs text-muted-foreground/60">{s.handle}</div>
                          </div>
                        </motion.a>
                        {idx < SOCIALS.length - 1 && <Separator className="bg-border/30 mt-1" />}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </ScrollReveal>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
