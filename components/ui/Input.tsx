"use client";

import {
  Input as RacInput,
  Label,
  TextField,
  type TextFieldProps,
} from "react-aria-components";
import { input } from "@/styled-system/recipes";
import { css } from "@/styled-system/css";

type Props = TextFieldProps & {
  label: string;
  placeholder?: string;
  className?: string;
};

export function Input({ label, placeholder, className, ...props }: Props) {
  return (
    <TextField
      {...props}
      className={css({ display: "flex", flexDirection: "column", gap: "2" })}
    >
      <Label
        className={css({
          fontFamily: "body",
          fontWeight: "600",
          fontSize: "0.95rem",
        })}
      >
        {label}
      </Label>
      <RacInput
        placeholder={placeholder}
        className={[input(), className].filter(Boolean).join(" ")}
      />
    </TextField>
  );
}
