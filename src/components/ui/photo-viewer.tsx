"use client";

import { Dialog } from "radix-ui";
import {
  createContext,
  type KeyboardEvent,
  type ReactNode,
  useContext,
  useRef,
  useState,
} from "react";
import { Button } from "./button";

type Photo = { caption: string; image: ReactNode };
type Labels = { open: string; close: string; previous: string; next: string };

const ViewerContext = createContext<{
  open: (index: number, trigger: HTMLElement) => void;
  label: string;
} | null>(null);

type PhotoViewerProps = { photos: Photo[]; labels: Labels; children: ReactNode };

export function PhotoViewer({ photos, labels, children }: PhotoViewerProps) {
  const [index, setIndex] = useState<number | null>(null);
  const trigger = useRef<HTMLElement>(null);
  const photo = index === null ? undefined : photos[index];
  const move = (step: number) =>
    setIndex((current) => ((current ?? 0) + step + photos.length) % photos.length);

  const open = (next: number, element: HTMLElement) => {
    trigger.current = element;
    setIndex(next);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };

  return (
    <ViewerContext value={{ open, label: labels.open }}>
      {children}
      <Dialog.Root open={Boolean(photo)} onOpenChange={(isOpen) => !isOpen && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay fixed inset-0 z-20 bg-surface-ground/95" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={onKeyDown}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              trigger.current?.focus();
            }}
            className="dialog-content fixed inset-0 z-20 m-auto grid h-fit max-h-svh w-fit max-w-full gap-(--space-4) overflow-y-auto p-(--space-4)"
          >
            {photo?.image}
            <div className="flex flex-wrap items-center justify-between gap-(--space-3)">
              <Dialog.Title className="font-normal text-body leading-(--font-leading-body)">
                {photo?.caption}
              </Dialog.Title>
              <div className="flex gap-(--space-2)">
                <ArrowButton
                  label={labels.previous}
                  path="M10 2L4 8L10 14"
                  onClick={() => move(-1)}
                />
                <ArrowButton label={labels.next} path="M6 2L12 8L6 14" onClick={() => move(1)} />
                <Dialog.Close asChild>
                  <Button>{labels.close}</Button>
                </Dialog.Close>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </ViewerContext>
  );
}

type ArrowButtonProps = { label: string; path: string; onClick: () => void };

function ArrowButton({ label, path, onClick }: ArrowButtonProps) {
  return (
    <Button variant="secondary" aria-label={label} onClick={onClick}>
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="size-4 fill-none stroke-2 stroke-current"
      >
        <path d={path} />
      </svg>
    </Button>
  );
}

export function PhotoTrigger({ index, children }: { index: number; children: ReactNode }) {
  const viewer = useContext(ViewerContext);
  if (!viewer) throw new Error("PhotoTrigger needs a PhotoViewer above it");
  return (
    <button
      type="button"
      onClick={({ currentTarget }) => viewer.open(index, currentTarget)}
      className="group relative block w-full overflow-clip rounded-tr-media"
    >
      {children}
      <span className="sr-only">. {viewer.label}</span>
      <span
        aria-hidden="true"
        className="absolute right-(--space-3) bottom-(--space-3) grid size-(--size-target) place-items-center rounded-control bg-surface-ground transition-colors duration-(--duration-quick) group-hover:bg-action-background group-hover:text-action-text"
      >
        <svg
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="size-4 fill-none stroke-2 stroke-current"
        >
          <path d="M9.5 2H14V6.5M6.5 14H2V9.5M14 2L9 7M2 14L7 9" />
        </svg>
      </span>
    </button>
  );
}
