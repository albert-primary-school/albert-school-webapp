import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Hello World</h1>
        <p>Albert School webapp — Vercel deployment smoke test (Spec 001).</p>
      </main>
    </div>
  );
}
