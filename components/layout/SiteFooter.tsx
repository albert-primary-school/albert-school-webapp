import { css } from "@/styled-system/css";
import { safety, school } from "@/lib/content/home";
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
          gridTemplateColumns: { base: "1fr", md: "1.2fr 1fr" },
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
