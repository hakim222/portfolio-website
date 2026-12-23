import { Children, isValidElement, type ReactNode } from "react";
import { CompareTabs } from "./compare-tabs";

type VersionProps = { name: string; children: ReactNode };

export function Version({ children }: VersionProps) {
  return children;
}

export function Compare({ label, children }: { label: string; children: ReactNode }) {
  const versions = Children.toArray(children).flatMap((child) =>
    isValidElement<VersionProps>(child) ? [{ name: child.props.name, content: child }] : [],
  );
  return <CompareTabs label={label} versions={versions} />;
}
