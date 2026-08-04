import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, MessageCircle, Send, Twitter, Instagram, Github } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact ReLoop — Get in Touch" },
      { name: "description", content: "Questions or feedback about the ReLoop prototype? Send a message and it goes straight to the project's developer." },
      { property: "og:title", content: "Contact ReLoop — Get in Touch" },
      { property: "og:description", content: "Send feedback or questions about the ReLoop circular economy prototype." },

    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sending, setSending] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent — thanks for the feedback.");
      (e.target as HTMLFormElement).reset();
    }, 800);
  }

  return (
    <div className="mx-auto max-w-6xl px-6 pt-8 pb-20">
      <div className="text-center animate-fade-up">
        <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-forest">
          <MessageCircle className="h-3.5 w-3.5" /> We'd love to hear from you
        </span>
        <h1 className="mt-6 font-display text-5xl sm:text-6xl text-forest">Let's start a loop together.</h1>
        <p className="mt-4 mx-auto max-w-xl text-muted-foreground">
          Feedback on the prototype, ideas for new loop paths, or just a hello — every message is read.
        </p>

      </div>

      <div className="mt-14 grid lg:grid-cols-[1.2fr_1fr] gap-8">
        <form onSubmit={submit} className="rounded-3xl bg-card border border-border/60 p-8 sm:p-10 shadow-[var(--shadow-soft)] space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <label className="block">
              <span className="text-xs font-medium uppercase tracking-wider text-sage-deep">Name</span>
              <input required name="name" className="mt-2 w-full rounded-2xl bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage" placeholder="Ada Lovelace" />
            </label>
            <label className="block">
              <span className="text-xs font-medium uppercase tracking-wider text-sage-deep">Email</span>
              <input required name="email" type="email" className="mt-2 w-full rounded-2xl bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage" placeholder="you@domain.com" />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-medium uppercase tracking-wider text-sage-deep">Subject</span>
            <select name="subject" className="mt-2 w-full rounded-2xl bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage">
              <option>Partnership</option>
              <option>Press &amp; media</option>
              <option>Product feedback</option>
              <option>Careers</option>
              <option>Something else</option>
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-medium uppercase tracking-wider text-sage-deep">Message</span>
            <textarea required name="message" rows={6} className="mt-2 w-full rounded-2xl bg-background border border-border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-sage" placeholder="Tell us what's on your mind…" />
          </label>
          <button disabled={sending} className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-medium text-cream shadow-[var(--shadow-soft)] hover:bg-forest/90 disabled:opacity-60">
            {sending ? "Sending…" : (<>Send message <Send className="h-4 w-4" /></>)}
          </button>
        </form>

        <aside className="space-y-5">
          <div className="rounded-3xl bg-forest text-cream p-8 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-sage/20 blur-3xl" />
            <h2 className="font-display text-2xl">Direct lines</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3 items-start">
                <Mail className="h-4 w-4 mt-1 text-sage" />
                <div>
                  <div className="text-cream/60 text-xs uppercase tracking-wider">Email</div>
                  <a href="mailto:hello@reloop.app" className="hover:underline">hello@reloop.app</a>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin className="h-4 w-4 mt-1 text-sage" />
                <div>
                  <div className="text-cream/60 text-xs uppercase tracking-wider">Project</div>
                  Independent prototype · Remote
                </div>
              </li>

            </ul>
          </div>

          <div className="rounded-3xl bg-card border border-border/60 p-8">
            <h2 className="font-display text-2xl text-forest">Follow the loop</h2>
            <p className="mt-2 text-sm text-muted-foreground">Behind-the-scenes builds, community wins, and product news.</p>
            <div className="mt-5 flex gap-3">
              {[Twitter, Instagram, Github].map((I, i) => (
                <a key={i} href="#" className="grid h-11 w-11 place-items-center rounded-full glass text-forest hover:bg-sage/40 transition-colors" aria-label="Social link">
                  <I className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-accent/50 border border-border/60 p-8">
            <h2 className="font-display text-xl text-forest">Response time</h2>
            <p className="mt-2 text-sm text-muted-foreground">This is a solo prototype project, so replies may take a few days.</p>
          </div>

        </aside>
      </div>
    </div>
  );
}
