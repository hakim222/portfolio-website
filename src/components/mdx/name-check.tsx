"use client";

import { useState } from "react";

type NameCheckProps = {
  label: string;
  start: string;
  latin: string;
  unicode: string;
  capital: string;
  accepted: string;
  refused: string;
};

const capitalise = (name: string) => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

export function NameCheck({ label, start, accepted, refused, ...tests }: NameCheckProps) {
  const [name, setName] = useState(start);
  const verdict = (pattern: RegExp) => (pattern.test(name) ? accepted : refused);
  const results = [
    { test: tests.latin, result: verdict(/^[A-Za-z]+$/) },
    { test: tests.unicode, result: verdict(/^\p{L}+$/u) },
    { test: tests.capital, result: capitalise(name) },
  ];

  return (
    <div className="my-(--space-6) rounded-tr-media bg-surface-raised p-(--space-5)">
      <label className="block font-semibold">
        {label}
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="off"
          spellCheck={false}
          maxLength={40}
          dir="auto"
          className="mt-(--space-2) block min-h-(--size-target) w-full rounded-control border border-line-control bg-surface-ground px-(--space-3) font-normal"
        />
      </label>
      <output className="mt-(--space-4) block">
        {results.map(({ test, result }) => (
          <span
            key={test}
            className="flex flex-wrap justify-between gap-x-(--space-4) border-line-quiet border-b py-(--space-3) last:border-b-0 last:pb-0"
          >
            <span>{test}</span>
            <bdi className="break-all font-semibold text-accent-mark">{result}</bdi>
          </span>
        ))}
      </output>
    </div>
  );
}
