import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Max 100 characters"),
  email: z.string().trim().email("Enter a valid email").max(255, "Max 255 characters"),
  subject: z.string().trim().min(1, "Subject is required").max(140, "Max 140 characters"),
  message: z.string().trim().min(1, "Message is required").max(2000, "Max 2000 characters"),
});

type ContactValues = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
    mode: "onBlur",
  });

  const onSubmit = (values: ContactValues) => {
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      toast({
        title: "Check the form",
        description: "Please fix the fields marked in red.",
        variant: "destructive",
      });
      return;
    }

    const { name, email, subject, message } = parsed.data;
    const to = "hello@example.com";
    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n");
    const href = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    // encodeURIComponent ensures user input is safely encoded for the URL.

    window.location.href = href;
  };

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container py-12 md:py-16">
          <div className="max-w-3xl">
            <Badge variant="secondary">Contact</Badge>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight md:text-5xl">Say hello.</h1>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              If you’re reaching out about a project, tell me the decision you’re trying to make, the constraints, and what “good” looks like.
            </p>
          </div>
        </div>
      </header>

      <section className="container py-10 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[1fr,320px]">
          <div className="min-w-0">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl tracking-tight">Write a note</CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input autoComplete="name" placeholder="Your name" {...field} />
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
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input autoComplete="email" inputMode="email" placeholder="you@company.com" {...field} />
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
                          <FormLabel>Subject</FormLabel>
                          <FormControl>
                            <Input placeholder="What are you working on?" {...field} />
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
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea rows={7} placeholder="Context, constraints, timeline, and the decision…" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="flex flex-wrap items-center gap-3">
                      <Button type="submit">Open email client</Button>
                      <Button asChild variant="outline">
                        <a href="mailto:hello@example.com">Email directly</a>
                      </Button>
                      <span className="text-xs text-muted-foreground">
                        This form opens your email app—nothing is stored.
                      </span>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <aside className="min-w-0">
            <div className="sticky top-8 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div>
                    <div className="text-xs text-muted-foreground">Email</div>
                    <a className="block font-medium hover:underline" href="mailto:hello@example.com">
                      hello@example.com
                    </a>
                  </div>

                  <Separator />

                  <a className="block text-muted-foreground hover:text-foreground" href="#" onClick={(e) => e.preventDefault()}>
                    LinkedIn (placeholder)
                  </a>
                  <a className="block text-muted-foreground hover:text-foreground" href="#" onClick={(e) => e.preventDefault()}>
                    GitHub (placeholder)
                  </a>
                  <a className="block text-muted-foreground hover:text-foreground" href="#" onClick={(e) => e.preventDefault()}>
                    Calendar link (placeholder)
                  </a>
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
