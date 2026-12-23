"use client";

import { cn } from "cn";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Ui } from "@/lib/content";

const SECTIONS = ["work", "experience", "articles", "about"] as const;

type SiteNavProps = { labels: Ui["nav"]; current?: (typeof SECTIONS)[number] };

export function SiteNav({ labels, current }: SiteNavProps) {
  const [visible, setVisible] = useState<string | undefined>(current);

  useEffect(() => {
    if (current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (isIntersecting) setVisible(target.id);
          else setVisible((id) => (id === target.id ? undefined : id));
        }
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const section of document.querySelectorAll("main > section[id]")) {
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, [current]);

  return (
    <nav aria-label={labels.main} className="flex flex-wrap gap-x-(--space-3) md:gap-x-(--space-5)">
      {SECTIONS.map((section) => (
        <Link
          key={section}
          href={`/#${section}`}
          aria-current={visible === section ? (current ? "page" : "location") : undefined}
          className={cn(
            "relative inline-flex min-h-(--size-target) items-center font-medium text-small after:absolute after:inset-x-0 after:bottom-1 after:h-1 after:origin-left after:-skew-x-[19deg] after:bg-accent-mark after:transition-transform after:duration-(--duration-base) md:text-body",
            visible === section ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
          )}
        >
          {labels[section]}
        </Link>
      ))}
    </nav>
  );
}
