import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HomeLayout } from "@/components/home/HomeLayout";
import { css } from "@/styled-system/css";

export default function HomePage() {
  return (
    <>
      <SiteHeader variant="tickerOnly" />
      <main
        className={css({
          flex: "1",
          display: "flex",
          flexDirection: "column",
        })}
      >
        <HomeLayout />
      </main>
      <SiteFooter />
    </>
  );
}
