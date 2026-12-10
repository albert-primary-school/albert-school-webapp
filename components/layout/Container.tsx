import { css } from "@/styled-system/css";

type Props = {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "section" | "header" | "footer" | "main" | "nav";
};

export function Container({ children, className, as: Tag = "div" }: Props) {
  return (
    <Tag
      className={[
        css({
          width: "100%",
          maxW: "72rem",
          mx: "auto",
          px: { base: "4", md: "6", xl: "8" },
        }),
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Tag>
  );
}
