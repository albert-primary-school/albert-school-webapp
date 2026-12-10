import { css } from "@/styled-system/css";

type Props = {
  flip?: boolean;
  drift?: boolean;
};

/** Decorative section divider; colour follows current theme wave token. */
export function WaveDivider({ flip, drift = true }: Props) {
  return (
    <div
      aria-hidden
      className={[
        drift ? "albert-wave-drift" : "",
        css({
          lineHeight: 0,
          color: "var(--wave-color)",
          transform: flip ? "scaleY(-1)" : undefined,
          mt: flip ? undefined : "-1px",
          overflow: "hidden",
        }),
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className={css({
          display: "block",
          width: "110%",
          ml: "-5%",
          height: { base: "56px", md: "80px" },
        })}
      >
        <path
          fill="currentColor"
          d="M0,40 C180,90 360,10 540,42 C720,74 900,95 1080,50 C1260,8 1380,55 1440,40 L1440,90 L0,90 Z"
        />
        <path
          fill="var(--color-surface)"
          opacity="0.35"
          d="M0,55 C220,20 420,80 640,48 C860,16 1100,70 1440,36 L1440,90 L0,90 Z"
        />
      </svg>
    </div>
  );
}
