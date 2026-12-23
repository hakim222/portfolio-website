"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import type { Ui } from "@/lib/content";
import { AA_BODY_TEXT, contrastRatio } from "@/lib/contrast";
import { fill } from "@/lib/i18n";
import {
  type Palette,
  SURFACES,
  type Surface,
  TEXT_COLORS,
  type TextColor,
} from "./contrast-colors";

type ContrastDemoProps = { labels: Ui["contrastDemo"]; palette: Palette };

export function ContrastDemo({ labels, palette }: ContrastDemoProps) {
  const [text, setText] = useState<TextColor>("text-primary");
  const [surface, setSurface] = useState<Surface>("surface-ground");

  const ratio = contrastRatio(palette[text], palette[surface]);
  const passes = ratio >= AA_BODY_TEXT;
  // Rounded down, so a pair that just fails never looks like a pass.
  const shownRatio = (Math.floor(ratio * 10) / 10).toFixed(1);

  return (
    <div className="grid gap-(--space-4)">
      <p
        className="grid min-h-40 place-items-center rounded-tr-media p-(--space-5) text-center font-medium text-h3"
        style={{ color: palette[text], background: palette[surface] }}
      >
        {labels.sample}
      </p>
      <p role="status" className={passes ? "text-feedback-success" : "text-feedback-error"}>
        {fill(passes ? labels.passes : labels.fails, { ratio: shownRatio })}
      </p>
      <Choice
        label={labels.text}
        options={TEXT_COLORS}
        names={labels.colors}
        value={text}
        onChange={setText}
      />
      <Choice
        label={labels.surface}
        options={SURFACES}
        names={labels.colors}
        value={surface}
        onChange={setSurface}
      />
      <p className="text-text-secondary">{labels.hint}</p>
    </div>
  );
}

type ChoiceProps<Option extends string> = {
  label: string;
  options: readonly Option[];
  names: Record<Option, string>;
  value: Option;
  onChange: (option: Option) => void;
};

function Choice<Option extends string>({
  label,
  options,
  names,
  value,
  onChange,
}: ChoiceProps<Option>) {
  const id = useId();
  return (
    // biome-ignore lint/a11y/useSemanticElements: a fieldset can't lay out its legend in a row
    <div role="group" aria-labelledby={id} className="grid gap-(--space-2)">
      <span id={id} className="font-medium">
        {label}
      </span>
      <div className="flex flex-wrap gap-(--space-2)">
        {options.map((option) => (
          <Button
            key={option}
            variant="toggle"
            aria-pressed={option === value}
            onClick={() => onChange(option)}
          >
            {names[option]}
          </Button>
        ))}
      </div>
    </div>
  );
}
