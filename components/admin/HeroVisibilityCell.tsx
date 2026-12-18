"use client";

import { useState } from "react";

type HeroVisibilityCellProps = {
  cellData?: string | null;
  rowData?: { id?: number | string };
};

/**
 * Show / Hide control on the Hero slides list, so an admin can change
 * visibility without opening the picture.
 */
export function HeroVisibilityCell({
  cellData,
  rowData,
}: HeroVisibilityCellProps) {
  const initial = cellData === "show" ? "show" : "hide";
  const [value, setValue] = useState<"hide" | "show">(initial);
  const [pending, setPending] = useState(false);
  const [note, setNote] = useState("");
  const id = rowData?.id;

  async function onChange(next: "hide" | "show") {
    if (id == null) return;
    const previous = value;
    setValue(next);
    setNote("");
    setPending(true);

    try {
      const response = await fetch(`/api/hero-slides/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visibility: next }),
      });

      if (!response.ok) {
        setValue(previous);
        setNote("Could not update Show on homepage.");
        return;
      }

      const body = (await response.json()) as {
        doc?: { visibility?: string };
      };
      const saved = body.doc?.visibility === "show" ? "show" : "hide";
      setValue(saved);
      if (next === "show" && saved === "hide") {
        setNote("Approve the picture before it can be shown.");
      }
    } catch {
      setValue(previous);
      setNote("Could not update Show on homepage.");
    } finally {
      setPending(false);
    }
  }

  return (
    <span
      onClick={(event) => event.stopPropagation()}
      onMouseDown={(event) => event.stopPropagation()}
    >
      <select
        aria-label="Show on homepage"
        disabled={pending || id == null}
        value={value}
        onChange={(event) => {
          const next = event.target.value === "show" ? "show" : "hide";
          void onChange(next);
        }}
      >
        <option value="hide">Hide</option>
        <option value="show">Show</option>
      </select>
      {note ? (
        <span style={{ display: "block", marginTop: 4 }}>{note}</span>
      ) : null}
    </span>
  );
}
