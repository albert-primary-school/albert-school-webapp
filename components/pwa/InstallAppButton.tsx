"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import { ensureServiceWorker } from "@/lib/push/client";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

function isStandaloneDisplay(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    ("standalone" in navigator &&
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone))
  );
}

function isIosDevice(): boolean {
  if (typeof window === "undefined") return false;
  return (
    /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

export function InstallAppButton() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(
    null,
  );
  const [installed, setInstalled] = useState(isStandaloneDisplay);
  const [iosHint] = useState(() => isIosDevice() && !isStandaloneDisplay());
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    void ensureServiceWorker().catch(() => {
      /* non-fatal on unsupported browsers */
    });

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferred(event as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    return () =>
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
  }, []);

  if (installed) {
    return (
      <Button variant="subtle" size="sm" isDisabled>
        App installed
      </Button>
    );
  }

  return (
    <div>
      <Button
        variant="secondary"
        size="sm"
        onPress={async () => {
          if (deferred) {
            await deferred.prompt();
            const choice = await deferred.userChoice;
            if (choice.outcome === "accepted") {
              setInstalled(true);
              setDeferred(null);
            }
            return;
          }
          if (iosHint) {
            setMessage(
              "On iPhone: tap Share, then Add to Home Screen. Open the app from your home screen to enable notifications.",
            );
            return;
          }
          setMessage(
            "Use your browser’s install option, or open this page in Chrome on Android for a one-tap install.",
          );
        }}
      >
        Install app
      </Button>
      {message ? (
        <p
          style={{
            marginTop: "0.5rem",
            fontSize: "0.9rem",
            color: "var(--color-muted)",
            maxWidth: "28rem",
          }}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
