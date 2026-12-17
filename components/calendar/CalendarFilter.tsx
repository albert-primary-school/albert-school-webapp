"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import { css } from "@/styled-system/css";

type ClassOption = {
  slug: string;
  name: string;
  colour: string;
};

type Props = {
  classes: ClassOption[];
  selected: string | null;
};

export function CalendarFilter({ classes, selected }: Props) {
  const router = useRouter();

  return (
    <div
      className={css({
        position: "sticky",
        top: 0,
        zIndex: 10,
        bg: "bg",
        borderBottomWidth: "1px",
        borderBottomStyle: "solid",
        borderBottomColor: "border",
        py: "3",
        mb: "6",
      })}
    >
      <div
        className={css({
          display: "flex",
          flexWrap: "wrap",
          gap: "2",
        })}
        role="list"
        aria-label="Filter calendar by class"
      >
        <FilterChip
          href="/calendar"
          label="All (whole school)"
          active={!selected}
          colour="var(--color-brand)"
          onNavigate={() => router.push("/calendar")}
        />
        {classes.map((item) => (
          <FilterChip
            key={item.slug}
            href={`/calendar?class=${item.slug}`}
            label={item.name}
            active={selected === item.slug}
            colour={item.colour}
            onNavigate={() => router.push(`/calendar?class=${item.slug}`)}
          />
        ))}
      </div>
    </div>
  );
}

function FilterChip({
  href,
  label,
  active,
  colour,
  onNavigate,
}: {
  href: string;
  label: string;
  active: boolean;
  colour: string;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      role="listitem"
      onClick={(event) => {
        event.preventDefault();
        onNavigate();
      }}
      className={css({
        display: "inline-flex",
        alignItems: "center",
        px: "3",
        py: "1.5",
        borderRadius: "md",
        fontSize: "0.9rem",
        fontWeight: "700",
        textDecoration: "none",
        borderWidth: "2px",
        borderStyle: "solid",
        borderColor: colour,
        bg: active ? colour : "transparent",
        color: active ? "white" : "fg",
        _hover: { opacity: 0.92 },
      })}
      aria-current={active ? "true" : undefined}
    >
      {label}
    </Link>
  );
}
