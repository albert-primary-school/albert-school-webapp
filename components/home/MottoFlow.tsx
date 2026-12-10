import { css } from "@/styled-system/css";
import { strapline } from "@/lib/content/home";

type Props = {
  compact?: boolean;
};

/** Clean frosted pill/card carrying the bilingual motto with full contrast on every backdrop. */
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
          borderRadius: "1.5rem",
          borderWidth: "2px",
          borderStyle: "solid",
          borderColor: "rgba(255, 255, 255, 0.9)",
          boxShadow: "0 12px 30px rgba(26, 31, 46, 0.16)",
          textAlign: "center",
          px: { base: "5", md: "8" },
          py: compact ? { base: "3.5", md: "4.5" } : { base: "4.5", md: "6" },
        }),
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.94)",
        backdropFilter: "blur(10px)",
      }}
    >
      <p
        className={css({
          m: 0,
          fontFamily: "display",
          fontWeight: "700",
          color: "ink",
          fontSize: compact
            ? { base: "1rem", md: "1.15rem" }
            : { base: "1.1rem", md: "1.35rem" },
          lineHeight: "1.35",
        })}
      >
        {strapline.en}
      </p>
      <p
        className={css({
          m: 0,
          mt: "1.5",
          color: "brand",
          fontWeight: "600",
          fontSize: compact
            ? { base: "0.88rem", md: "1rem" }
            : { base: "0.95rem", md: "1.08rem" },
          lineHeight: "1.35",
        })}
      >
        {strapline.cy}
      </p>
    </div>
  );
}
