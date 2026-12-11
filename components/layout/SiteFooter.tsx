import Link from "next/link";
import { css } from "@/styled-system/css";
import { footerLinks, safety, school } from "@/lib/content/home";
import { Container } from "./Container";

export function SiteFooter() {
  return (
    <footer
      className={css({
        bg: "utility",
        color: "utility.fg",
        py: { base: "8", md: "10" },
        mt: "auto",
      })}
    >
      <Container
        className={css({
          display: "grid",
          gap: "8",
          gridTemplateColumns: { base: "1fr", md: "1.1fr 1fr 1fr" },
        })}
      >
        <div>
          <h2
            className={css({
              fontFamily: "display",
              fontSize: "1.6rem",
              m: 0,
              mb: "3",
            })}
          >
            {school.name}
          </h2>
          <p className={css({ m: 0, mb: "1", opacity: 0.95 })}>Contact us</p>
          {school.addressLines.map((line) => (
            <p key={line} className={css({ m: 0, lineHeight: "1.6" })}>
              {line}
            </p>
          ))}
          <p className={css({ m: 0, mt: "3" })}>
            <a href={school.phoneHref}>Tel: {school.phone}</a>
          </p>
          <p className={css({ m: 0 })}>
            <a href={school.emailHref}>{school.email}</a>
          </p>
          <p
            className={css({
              m: 0,
              mt: "3",
              fontSize: "0.85rem",
              opacity: 0.85,
              maxW: "36rem",
            })}
          >
            {school.officeHoursNote}
          </p>
        </div>

        <nav aria-label="Footer">
          <h3 className={css({ fontSize: "1.1rem", m: 0, mb: "3" })}>
            School pages
          </h3>
          <ul
            className={css({
              listStyle: "none",
              m: 0,
              p: 0,
              display: "grid",
              gap: "2",
              gridTemplateColumns: { base: "1fr", sm: "repeat(2, 1fr)" },
              fontSize: "0.92rem",
            })}
          >
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={css({
                    color: "utility.fg",
                    textDecoration: "none",
                    opacity: 0.92,
                    _hover: {
                      opacity: 1,
                      textDecoration: "underline",
                      textUnderlineOffset: "3px",
                    },
                  })}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className={css({ fontSize: "1.1rem", m: 0, mb: "3" })}>
            Safeguarding
          </h3>
          <p className={css({ m: 0, mb: "2", lineHeight: "1.5" })}>
            {safety.rightToBeSafe}
          </p>
          <p className={css({ m: 0, mb: "4", lineHeight: "1.5" })}>
            {safety.ceopBody}
          </p>
          <a
            href={safety.ceopHref}
            target="_blank"
            rel="noopener noreferrer"
            className={css({
              display: "inline-flex",
              alignItems: "center",
              minH: "44px",
              px: "4",
              borderRadius: "md",
              bg: "secondary",
              color: "secondary.fg",
              fontWeight: "700",
            })}
          >
            Make a CEOP report
          </a>
        </div>
      </Container>
    </footer>
  );
}
