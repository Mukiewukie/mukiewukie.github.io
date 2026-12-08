"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { PixelAvatar } from "@/components/PixelAvatar";

const navigationLinks = [
  { href: "/about", label: "About" },
  { href: "/problems", label: "Problems" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/recognition", label: "Recognition" },
];

type NavigateWithTransition = (href: string) => void;
const NavigationContext = createContext<NavigateWithTransition>(() => {});

type TransitionLinkProps = {
  href: string;
  className?: string;
  children: React.ReactNode;
};

// Internal links use the page transition; external links keep native browser behavior.
export function TransitionLink({ href, className, children }: TransitionLinkProps) {
  const navigate = useContext(NavigationContext);

  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={className}
      onClick={(event) => {
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.button !== 0 ||
          href.includes("#")
        ) {
          return;
        }

        event.preventDefault();
        navigate(href);
      }}
    >
      {children}
    </Link>
  );
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  const [phase, setPhase] = useState<"idle" | "cover" | "reveal">("idle");
  const target = useRef<string | null>(null);
  const [biome, setBiome] = useState<"forest" | "cavern">("forest");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setBiome(document.documentElement.dataset.theme === "cavern" ? "cavern" : "forest");
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggleBiome = () => {
    const next = biome === "forest" ? "cavern" : "forest";
    setBiome(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("biome", next);
    } catch {
      // The theme can still change for this visit when storage is unavailable.
    }
  };

  const navigateWithTransition = useCallback<NavigateWithTransition>(
    (href) => {
      const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (href === pathname || phase !== "idle" || reducedMotion) {
        if (href !== pathname) router.push(href);
        return;
      }

      target.current = href;
      setPhase("cover");
      setTimeout(() => router.push(href), 220);
      setTimeout(() => {
        if (target.current) {
          target.current = null;
          setPhase("idle");
        }
      }, 3000);
    },
    [router, pathname, phase]
  );

  useEffect(() => {
    if (!target.current) return;

    target.current = null;
    window.scrollTo(0, 0);
    setPhase("reveal");

    const timeout = setTimeout(() => setPhase("idle"), 300);
    return () => clearTimeout(timeout);
  }, [pathname]);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const progress = max > 0 ? Math.min(scrollY / max, 1) : 0;
      if (bar.current) {
        bar.current.style.transform = `scaleX(${progress})`;
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return (
    <NavigationContext.Provider value={navigateWithTransition}>
      <header className="nav">
        <div className="wrap nav-in">
          <TransitionLink href="/" className="brand">
            <PixelAvatar head size={26} />
            <span>
              mukesh<i>.</i>
            </span>
          </TransitionLink>
          <nav className="links" aria-label="Primary">
            {navigationLinks.map((link) => {
              const isActive = pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={isActive ? "on" : undefined}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(event) => {
                    if (
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.button !== 0
                    ) {
                      return;
                    }

                    event.preventDefault();
                    navigateWithTransition(link.href);
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <button
            type="button"
            className="biome"
            onClick={toggleBiome}
            aria-pressed={biome === "cavern"}
            title="Change theme"
          >
            <span aria-hidden="true">{biome === "forest" ? "☀" : "☾"}</span>{" "}
            {biome === "forest" ? "Forest Day" : "Underground Cavern"}
          </button>
        </div>
        <div className="bar" aria-hidden="true">
          <div ref={bar} />
        </div>
      </header>
      {children}
      {phase !== "idle" ? <div className={`wipe ${phase}`} aria-hidden="true" /> : null}
    </NavigationContext.Provider>
  );
}
