"use client";

import { css } from "@/styled-system/css";
import { placeholderAvatars } from "@/lib/content/placeholders";
import { Section } from "@/components/layout/Section";
import { FramedMedia } from "./FramedMedia";

export function LifeAtAlbert() {
  return (
    <Section tone="muted" id="life-at-albert">
      <h2
        className={css({
          fontFamily: "display",
          fontSize: { base: "1.75rem", md: "2rem" },
          mb: "2",
          color: "brand",
        })}
      >
        Life at Albert
      </h2>
      <p className={css({ color: "muted", mb: "6", maxW: "36rem" })}>
        A colourful peek at school life — illustrated placeholders for now,
        ready to swap for consented photos later.
      </p>
      <ul
        className={css({
          listStyle: "none",
          m: 0,
          p: 0,
          display: "flex",
          flexWrap: "wrap",
          gap: { base: "4", md: "6" },
          justifyContent: { base: "center", md: "flex-start" },
        })}
      >
        {placeholderAvatars.map((avatar, index) => (
          <li
            key={avatar.id}
            className={`albert-pop-in`}
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <FramedMedia
              src={avatar.src}
              alt={avatar.alt}
              colorToken={avatar.colorToken}
              size="lg"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
