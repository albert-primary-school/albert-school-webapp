"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import {
  getPushSubscription,
  readFollowedClasses,
  writeFollowedClasses,
} from "@/lib/push/client";

type Props = {
  slug: string;
  className: string;
  vapidPublicKey: string;
};

export function FollowClassButton({ slug, className, vapidPublicKey }: Props) {
  const [following, setFollowing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const sync = () => setFollowing(readFollowedClasses().includes(slug));
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener("albert-followed-change", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("albert-followed-change", sync);
    };
  }, [slug]);

  return (
    <div>
      <Button
        variant={following ? "outline" : "solid"}
        size="md"
        isDisabled={busy || !vapidPublicKey}
        onPress={async () => {
          setBusy(true);
          setError(null);
          try {
            if (!vapidPublicKey) {
              throw new Error(
                "Push is not configured on this environment yet.",
              );
            }
            if (Notification.permission === "denied") {
              throw new Error(
                "Notifications are blocked in browser settings for this site.",
              );
            }
            if (Notification.permission !== "granted") {
              const permission = await Notification.requestPermission();
              if (permission !== "granted") {
                throw new Error("Notification permission was not granted.");
              }
            }

            const subscription = await getPushSubscription(vapidPublicKey);
            const current = readFollowedClasses();

            if (following) {
              const next = current.filter((item) => item !== slug);
              writeFollowedClasses(next);
              if (next.length === 0) {
                await fetch("/api/push/unsubscribe", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ endpoint: subscription.endpoint }),
                });
              } else {
                await fetch("/api/push/subscribe", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    subscription: subscription.toJSON(),
                    classes: next,
                  }),
                });
              }
              setFollowing(false);
            } else {
              const next = [...new Set([...current, slug])];
              const response = await fetch("/api/push/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  subscription: subscription.toJSON(),
                  classes: next,
                }),
              });
              if (!response.ok) {
                throw new Error("Could not save subscription.");
              }
              writeFollowedClasses(next);
              setFollowing(true);
            }
          } catch (err) {
            setError(
              err instanceof Error ? err.message : "Something went wrong.",
            );
          } finally {
            setBusy(false);
          }
        }}
      >
        {following
          ? `Following ${className}`
          : `Get notifications for ${className}`}
      </Button>
      {error ? (
        <p
          role="alert"
          style={{
            marginTop: "0.5rem",
            color: "var(--color-nav-6)",
            fontSize: "0.9rem",
          }}
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}
