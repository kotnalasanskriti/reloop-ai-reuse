import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { Home, ScanLine, Users, LineChart, User, Leaf, Menu, X, LogOut, Plus, LogIn, Info, Sparkles, Mail, BookmarkCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth";
import { UploadProjectDialog } from "@/components/upload-project-dialog";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/scanner", label: "Scanner", icon: ScanLine },
  { to: "/community", label: "Community", icon: Users },
  { to: "/how-it-works", label: "How it works", icon: Sparkles },
  { to: "/about", label: "About", icon: Info },
  { to: "/contact", label: "Contact", icon: Mail },
  { to: "/dashboard", label: "Dashboard", icon: LineChart },
  { to: "/journey", label: "My Journey", icon: BookmarkCheck },
] as const;

export function Nav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const nav = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setMenuOpen(false); }, [pathname]);

  const initials = user?.user_metadata?.display_name?.slice(0, 2).toUpperCase() ?? user?.email?.slice(0, 2).toUpperCase() ?? "RL";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled ? "py-2" : "py-4"
        )}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div
            className={cn(
              "flex items-center justify-between rounded-full px-4 sm:px-6 py-2.5 transition-all duration-500",
              scrolled ? "glass shadow-[var(--shadow-soft)]" : "bg-transparent"
            )}
          >
            <Link to="/" className="flex items-center gap-2 group">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[var(--gradient-leaf)] text-cream shadow-[var(--shadow-soft)] transition-transform group-hover:rotate-12">
                <Leaf className="h-4.5 w-4.5" strokeWidth={2.2} />
              </span>
              <span className="font-display text-xl tracking-tight text-forest">ReLoop</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-0.5">
              {links.map((l) => {
                const active = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
                return (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={cn(
                      "relative px-3 py-2 text-sm font-medium rounded-full transition-colors",
                      active ? "text-forest" : "text-muted-foreground hover:text-forest"
                    )}
                  >
                    {active && <span className="absolute inset-0 rounded-full bg-sage/40" />}
                    <span className="relative">{l.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-2">
              {user ? (
                <>
                  <button
                    onClick={() => setUploadOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-full glass text-forest px-4 py-2 text-sm font-medium hover:bg-sage/30"
                  >
                    <Plus className="h-4 w-4" /> Upload
                  </button>
                  <div className="relative">
                    <button
                      onClick={() => setMenuOpen((v) => !v)}
                      className="grid h-10 w-10 place-items-center rounded-full bg-forest text-cream text-xs font-medium hover:bg-forest/90"
                      aria-label="Account menu"
                    >
                      {initials}
                    </button>
                    {menuOpen && (
                      <div className="absolute right-0 mt-2 w-48 rounded-2xl glass shadow-[var(--shadow-lift)] p-2 text-sm">
                        <Link to="/profile" className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-sage/30">
                          <User className="h-4 w-4" /> Profile
                        </Link>
                        <Link to="/dashboard" className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-sage/30">
                          <LineChart className="h-4 w-4" /> Dashboard
                        </Link>
                        <Link to="/journey" className="flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-sage/30">
                          <BookmarkCheck className="h-4 w-4" /> My ReLoop Journey
                        </Link>
                        <button
                          onClick={async () => { await signOut(); nav({ to: "/" }); }}
                          className="w-full flex items-center gap-2 rounded-xl px-3 py-2 hover:bg-clay/10 text-clay"
                        >
                          <LogOut className="h-4 w-4" /> Sign out
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <Link
                  to="/auth"
                  search={{ redirect: undefined }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-forest px-5 py-2 text-sm font-medium text-cream shadow-[var(--shadow-soft)] hover:bg-forest/90"
                >
                  <LogIn className="h-4 w-4" /> Sign in
                </Link>
              )}
            </div>

            <button
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden grid h-10 w-10 place-items-center rounded-full glass"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {open && (
            <div className="lg:hidden mt-2 glass rounded-3xl p-3 shadow-[var(--shadow-lift)] animate-fade-up">
              {links.map((l) => {
                const active = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to);
                return (
                  <Link
                    key={l.to}
                    to={l.to}
                    className={cn(
                      "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium",
                      active ? "bg-sage/40 text-forest" : "text-muted-foreground"
                    )}
                  >
                    <l.icon className="h-4 w-4" /> {l.label}
                  </Link>
                );
              })}
              <div className="mt-2 border-t border-border/60 pt-2">
                {user ? (
                  <>
                    <button
                      onClick={() => setUploadOpen(true)}
                      className="w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-forest"
                    >
                      <Plus className="h-4 w-4" /> Upload project
                    </button>
                    <button
                      onClick={async () => { await signOut(); nav({ to: "/" }); }}
                      className="w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-clay"
                    >
                      <LogOut className="h-4 w-4" /> Sign out
                    </button>
                  </>
                ) : (
                  <Link to="/auth" search={{ redirect: undefined }} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-forest">
                    <LogIn className="h-4 w-4" /> Sign in
                  </Link>
                )}
              </div>
            </div>
          )}
        </div>
      </header>
      <UploadProjectDialog open={uploadOpen} onClose={() => setUploadOpen(false)} />
    </>
  );
}

export function LeafBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-sage/30 blur-3xl animate-float" />
      <div className="absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full bg-accent/40 blur-3xl animate-float" style={{ animationDelay: "-3s" }} />
      <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-beige/50 blur-3xl animate-float" style={{ animationDelay: "-6s" }} />
      <Leaf className="absolute top-24 right-10 h-8 w-8 text-sage-deep/30 animate-float" />
      <Leaf className="absolute bottom-24 left-12 h-6 w-6 text-forest/20 animate-float" style={{ animationDelay: "-4s" }} />
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto max-w-7xl px-6 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--gradient-leaf)] text-cream">
              <Leaf className="h-4 w-4" />
            </span>
            <span className="font-display text-lg text-forest">ReLoop</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs">
            Give every object a second life. AI-powered reuse for a circular home.
          </p>
        </div>
        {[
          { title: "Platform", items: [{ l: "AI Scanner", to: "/scanner" }, { l: "Community", to: "/community" }, { l: "Dashboard", to: "/dashboard" }, { l: "Profile", to: "/profile" }] },
          { title: "Learn", items: [{ l: "How it works", to: "/how-it-works" }, { l: "Denim Upcycling Guide", to: "/community/denim-upcycling-guide" }, { l: "Community", to: "/community" }] },
          { title: "Company", items: [{ l: "About", to: "/about" }, { l: "Contact", to: "/contact" }, { l: "Sign in", to: "/auth", search: { redirect: undefined } }] },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-forest">{col.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {col.items.map((i) => (
                <li key={i.l}>
                  <Link to={i.to} search={i.search} className="hover:text-forest transition-colors">{i.l}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} ReLoop — designed with care for the planet.
      </div>
    </footer>
  );
}
