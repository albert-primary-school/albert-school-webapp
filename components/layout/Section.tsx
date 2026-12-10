import { css } from "@/styled-system/css";
import { Container } from "./Container";

type Props = {
  children: React.ReactNode;
  id?: string;
  tone?: "default" | "muted" | "brand";
  className?: string;
};

export function Section({ children, id, tone = "default", className }: Props) {
  const toneClass =
    tone === "muted"
      ? css({ bg: "bg.muted" })
      : tone === "brand"
        ? css({ bg: "brand", color: "brand.fg" })
        : undefined;

  return (
    <section
      id={id}
      className={[
        css({
          py: "section",
        }),
        toneClass,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Container>{children}</Container>
    </section>
  );
}
