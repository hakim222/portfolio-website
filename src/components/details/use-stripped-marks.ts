import { type RefObject, useEffect } from "react";
import { stripMarks } from "./strip-marks";

export function useStrippedMarks(page: RefObject<HTMLElement | null>, isActive: boolean) {
  useEffect(() => {
    if (!isActive || !page.current) return;

    const originals = new Map<Text, string>();
    const texts = document.createTreeWalker(page.current, NodeFilter.SHOW_TEXT);
    while (texts.nextNode()) {
      const node = texts.currentNode as Text;
      originals.set(node, node.data);
      node.data = stripMarks(node.data);
    }
    return () => {
      for (const [node, original] of originals) node.data = original;
    };
  }, [page, isActive]);
}
