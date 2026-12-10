import { css } from "@/styled-system/css";
import { strapline } from "@/lib/content/home";

type Props = {
  compact?: boolean;
};

/** Soft frosted organic ribbon carrying the bilingual motto (Coety-style). */
export function MottoFlow({ compact }: Props) {
  return (
    <div
      className={[
        "albert-motto-float",
        css({
          position: "relative",
          width: "100%",
          maxW: "42rem",
          mx: "auto",
          px: { base: "2", md: "4" },
        }),
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <svg
        aria-hidden
        viewBox="0 0 640 140"
        preserveAspectRatio="none"
        className={css({
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          filter: "drop-shadow(0 8px 20px rgba(26, 31, 46, 0.1))",
        })}
      >
        <path
          d="M36,78 C90,28 170,18 250,34 C330,50 390,110 470,96 C530,86 580,48 612,56 C620,58 624,68 618,78 C600,108 520,128 430,122 C340,116 280,74 200,70 C130,66 70,100 40,96 C28,94 24,86 36,78 Z"
          fill="var(--motto-ribbon)"
        />
      </svg>
      <div
        className={css({
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          px: { base: "6", md: "10" },
          py: compact ? { base: "5", md: "6" } : { base: "7", md: "9" },
        })}
      >
        <p
          className={css({
            m: 0,
            fontFamily: "display",
            fontWeight: "700",
            color: "ink",
            fontSize: compact
              ? { base: "0.95rem", md: "1.15rem" }
              : { base: "1.05rem", md: "1.35rem" },
            lineHeight: "1.35",
          })}
        >
          {strapline.en}
        </p>
        <p
          className={css({
            m: 0,
            mt: "1",
            color: "muted",
            fontSize: compact
              ? { base: "0.85rem", md: "0.95rem" }
              : { base: "0.9rem", md: "1.05rem" },
            lineHeight: "1.35",
          })}
        >
          {strapline.cy}
        </p>
      </div>
    </div>
  );
}
