import { card } from "@/styled-system/recipes";
import { css } from "@/styled-system/css";

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: "article" | "div" | "section";
};

export function Card({ children, className, as: Tag = "article" }: Props) {
  return (
    <Tag className={[card(), className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}

export function CardTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className={css({
        fontFamily: "display",
        fontSize: { base: "1.35rem", md: "1.5rem" },
        fontWeight: "700",
        mb: "2",
        color: "fg",
      })}
    >
      {children}
    </h3>
  );
}

export function CardBody({ children }: { children: React.ReactNode }) {
  return (
    <p className={css({ color: "muted", lineHeight: "1.6", mb: "4" })}>
      {children}
    </p>
  );
}
