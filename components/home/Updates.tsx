"use client";

import { css } from "@/styled-system/css";
import { updates } from "@/lib/content/home";
import { placeholderAvatars } from "@/lib/content/placeholders";
import { Section } from "@/components/layout/Section";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { LinkButton } from "@/components/ui/LinkButton";
import { useThemeVariant } from "@/components/layout/ThemeProvider";
import { FramedMedia } from "./FramedMedia";

export function Updates() {
  const { variant } = useThemeVariant();
  const compact = variant.density === "compact";

  return (
    <Section id="updates">
      <h2
        className={css({
          fontFamily: "display",
          fontSize: { base: "1.75rem", md: "2rem" },
          mb: "2",
          color: "brand",
        })}
      >
        School updates
      </h2>
      <p className={css({ color: "muted", mb: "6", maxW: "40rem" })}>
        Keep up to date with newsletters, payments and our PTA community.
      </p>
      <div
        className={css({
          display: "grid",
          gap: compact ? "3" : "5",
          gridTemplateColumns: {
            base: "1fr",
            md: "repeat(2, 1fr)",
            xl: "repeat(3, 1fr)",
          },
        })}
      >
        {updates.map((item, index) => {
          const avatar = placeholderAvatars[index % placeholderAvatars.length];
          return (
            <Card
              key={item.id}
              className={css({
                transition:
                  "transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease",
                borderWidth: "3px",
                _hover: {
                  transform: "translateY(-4px)",
                  borderColor: "brand",
                  boxShadow: "0 18px 36px rgba(26, 31, 46, 0.14)",
                },
              })}
            >
              <div
                className={css({
                  display: "flex",
                  gap: "4",
                  alignItems: "flex-start",
                  mb: "3",
                })}
              >
                <FramedMedia
                  src={avatar.src}
                  alt={avatar.alt}
                  colorToken={avatar.colorToken}
                  size="sm"
                />
                <div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardBody>{item.body}</CardBody>
                </div>
              </div>
              <LinkButton
                href={item.href}
                variant="outline"
                size="sm"
                external={"external" in item && item.external}
              >
                {item.cta}
              </LinkButton>
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
