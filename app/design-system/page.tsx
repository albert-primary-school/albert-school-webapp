import { css } from "@/styled-system/css";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardBody, CardTitle } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { LinkButton } from "@/components/ui/LinkButton";

export const metadata = {
  title: "Design system | Albert Primary",
};

export default function DesignSystemPage() {
  return (
    <main className={css({ py: "10", bg: "bg.muted", minH: "100dvh" })}>
      <Container>
        <h1
          className={css({
            fontFamily: "display",
            fontSize: { base: "2rem", md: "2.5rem" },
            color: "brand",
            mb: "2",
          })}
        >
          Design system
        </h1>
        <p className={css({ color: "muted", mb: "8", maxW: "40rem" })}>
          Common primitives used across the site. Use the homepage variant
          switcher to preview these controls under each palette.
        </p>

        <section className={css({ mb: "10" })}>
          <h2
            className={css({
              fontFamily: "display",
              fontSize: "1.5rem",
              mb: "4",
            })}
          >
            Buttons
          </h2>
          <div className={css({ display: "flex", flexWrap: "wrap", gap: "3" })}>
            <Button>Solid</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="subtle">Subtle</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <LinkButton href="/">Link button</LinkButton>
          </div>
        </section>

        <section className={css({ mb: "10" })}>
          <h2
            className={css({
              fontFamily: "display",
              fontSize: "1.5rem",
              mb: "4",
            })}
          >
            Cards
          </h2>
          <div
            className={css({
              display: "grid",
              gap: "4",
              gridTemplateColumns: { base: "1fr", md: "1fr 1fr" },
              maxW: "48rem",
            })}
          >
            <Card>
              <CardTitle>Example card</CardTitle>
              <CardBody>
                Cards use semantic surface, border and shadow tokens from the
                active theme variant.
              </CardBody>
              <LinkButton href="/design-system" variant="outline" size="sm">
                Action
              </LinkButton>
            </Card>
            <Card>
              <CardTitle>Another card</CardTitle>
              <CardBody>
                Prefer these over one-off boxes in page routes.
              </CardBody>
            </Card>
          </div>
        </section>

        <section>
          <h2
            className={css({
              fontFamily: "display",
              fontSize: "1.5rem",
              mb: "4",
            })}
          >
            Inputs
          </h2>
          <div className={css({ maxW: "24rem" })}>
            <Input label="Your name" placeholder="Jane Doe" />
          </div>
        </section>
      </Container>
    </main>
  );
}
