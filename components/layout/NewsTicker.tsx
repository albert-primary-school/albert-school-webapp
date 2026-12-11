import Link from "next/link";
import { css } from "@/styled-system/css";
import type { TickerItem } from "@/lib/content/home";

type Props = {
  items: readonly TickerItem[];
};

function TickerList({
  items,
  duplicate = false,
}: {
  items: readonly TickerItem[];
  duplicate?: boolean;
}) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={[
        css({
          display: "flex",
          alignItems: "center",
          listStyle: "none",
          m: 0,
          p: 0,
          whiteSpace: "nowrap",
        }),
        duplicate ? "albert-ticker-duplicate" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {items.map((item) => (
        <li
          key={duplicate ? `${item.id}-dup` : item.id}
          className={css({
            display: "inline-flex",
            alignItems: "center",
            gap: "3",
            pr: "6",
          })}
        >
          <span
            aria-hidden="true"
            className={css({
              display: "inline-block",
              width: "6px",
              height: "6px",
              borderRadius: "full",
              bg: "secondary",
              flexShrink: 0,
            })}
          />
          {item.href ? (
            <Link
              href={item.href}
              tabIndex={duplicate ? -1 : undefined}
              className={css({
                color: "utility.fg",
                textDecoration: "none",
                fontWeight: "600",
                _hover: {
                  textDecoration: "underline",
                  textUnderlineOffset: "3px",
                },
                _focusVisible: {
                  outline: "2px solid",
                  outlineColor: "secondary",
                  outlineOffset: "2px",
                  borderRadius: "sm",
                },
              })}
            >
              {item.text}
            </Link>
          ) : (
            <span className={css({ fontWeight: "600" })}>{item.text}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function NewsTicker({ items }: Props) {
  if (items.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="School news ticker"
      className={css({
        display: "flex",
        alignItems: "center",
        gap: "2.5",
        minW: 0,
        flex: "1 1 0%",
        width: "100%",
      })}
    >
      <span
        className={css({
          display: "inline-flex",
          alignItems: "center",
          px: "2",
          py: "0.5",
          borderRadius: "sm",
          bg: "secondary",
          color: "secondary.fg",
          fontSize: "0.7rem",
          fontWeight: "800",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          flexShrink: 0,
        })}
      >
        News
      </span>
      <div className="albert-ticker-viewport">
        <div className="albert-ticker-track">
          <TickerList items={items} />
          <TickerList items={items} duplicate />
        </div>
      </div>
    </div>
  );
}
