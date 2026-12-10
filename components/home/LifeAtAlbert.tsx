"use client";

import { css } from "@/styled-system/css";
import { placeholderAvatars } from "@/lib/content/placeholders";
import { Section } from "@/components/layout/Section";
import { FramedMedia } from "./FramedMedia";

type Props = {
  tilted?: boolean;
  compact?: boolean;
  framelessTop?: boolean;
};

const tiltAngles = ["-3deg", "2.5deg", "-2deg", "3deg"];

export function LifeAtAlbert({ tilted, compact, framelessTop }: Props) {
  return (
    <Section
      id="life-at-albert"
      className={[
        "albert-life-backdrop",
        css({
          overflow: "hidden",
          borderTopWidth: framelessTop ? "0px" : "1px",
          borderBottomWidth: "1px",
          borderColor: "border",
        }),
      ].join(" ")}
    >
      <div className={css({ position: "relative", zIndex: 1 })}>
        <h2
          className={css({
            fontFamily: "display",
            fontSize: { base: "1.75rem", md: "2.15rem" },
            mb: "2",
            color: "brand",
          })}
        >
          Life at Albert
        </h2>
        <p
          className={css({
            color: "ink",
            opacity: 0.85,
            mb: "6",
            maxW: "38rem",
          })}
        >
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
            gap: { base: "5", md: "7" },
            justifyContent: { base: "center", md: "flex-start" },
          })}
        >
          {placeholderAvatars.map((avatar, index) => (
            <li
              key={avatar.id}
              className="albert-pop-in"
              style={{
                animationDelay: `${index * 80}ms`,
                transform: tilted
                  ? `rotate(${tiltAngles[index % tiltAngles.length]})`
                  : undefined,
              }}
            >
              <FramedMedia
                src={avatar.src}
                alt={avatar.alt}
                colorToken={avatar.colorToken}
                size={compact ? "md" : "lg"}
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
