import Link from "next/link";
import { css } from "@/styled-system/css";
import { Container } from "./Container";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type Props = {
  title: string;
  subtitle?: string;
  breadcrumbs?: readonly BreadcrumbItem[];
  children: React.ReactNode;
};

export function PageShell({ title, subtitle, breadcrumbs, children }: Props) {
  const trail: readonly BreadcrumbItem[] = breadcrumbs ?? [
    { label: "Home", href: "/" },
    { label: title },
  ];

  return (
    <div
      className={css({
        minH: "100vh",
        display: "flex",
        flexDirection: "column",
        bg: "bg",
        color: "fg",
      })}
    >
      <SiteHeader />

      <section
        className={css({
          bg: "surface.muted",
          borderBottomWidth: "3px",
          borderBottomStyle: "solid",
          borderBottomColor: "brand",
          py: { base: "7", md: "10" },
        })}
      >
        <Container>
          <nav aria-label="Breadcrumb" className={css({ mb: "3" })}>
            <ol
              className={css({
                listStyle: "none",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "2",
                m: 0,
                p: 0,
                fontSize: "0.9rem",
                color: "muted",
              })}
            >
              {trail.map((item, idx) => (
                <li
                  key={`${item.label}-${idx}`}
                  className={css({
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "2",
                  })}
                >
                  {idx > 0 ? (
                    <span aria-hidden="true" className={css({ opacity: 0.6 })}>
                      /
                    </span>
                  ) : null}
                  {item.href ? (
                    <Link
                      href={item.href}
                      className={css({
                        color: "brand",
                        fontWeight: "600",
                        textDecoration: "none",
                        _hover: {
                          textDecoration: "underline",
                          textUnderlineOffset: "3px",
                        },
                      })}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      aria-current="page"
                      className={css({ fontWeight: "600" })}
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <h1
            className={css({
              fontFamily: "display",
              fontSize: { base: "2.25rem", md: "3rem" },
              fontWeight: "700",
              color: "brand",
              lineHeight: "1.1",
              m: 0,
            })}
          >
            {title}
          </h1>

          {subtitle ? (
            <p
              className={css({
                mt: "3",
                mb: 0,
                maxW: "44rem",
                fontSize: { base: "1rem", md: "1.125rem" },
                lineHeight: "1.6",
                color: "muted",
              })}
            >
              {subtitle}
            </p>
          ) : null}
        </Container>
      </section>

      <main className={css({ flex: "1 1 auto" })}>{children}</main>

      <SiteFooter />
    </div>
  );
}
