import { type RefObject, useEffect } from "react";
import { stripMarks } from "./strip-marks";

/** Takes the small marks out of every text on the page, and puts them back afterwards. */
export function useStrippedMarks(page: RefObject<HTMLElement | null>, isActive: boolean) {
  useEffect(() => {
    if (!isActive || !page.current) return;

    const changed = new Map<Text, { original: string; stripped: string }>();
    const strip = (node: Text) => {
      const original = node.data;
      if (changed.get(node)?.stripped === original) return;
      const stripped = stripMarks(original);
      if (stripped === original) return;
      changed.set(node, { original, stripped });
      node.data = stripped;
    };
    const stripAll = (root: Node) => {
      const texts = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (texts.nextNode()) strip(texts.currentNode as Text);
    };
    stripAll(page.current);

    // The demos keep working, so new text loses its marks as well.
    const observer = new MutationObserver((mutations) => {
      for (const { type, target, addedNodes } of mutations) {
        if (type === "characterData") strip(target as Text);
        for (const node of addedNodes) {
          if (node instanceof Text) strip(node);
          else stripAll(node);
        }
      }
    });
    observer.observe(page.current, { characterData: true, childList: true, subtree: true });

    return () => {
      observer.disconnect();
      for (const [node, { original, stripped }] of changed) {
        if (node.data === stripped) node.data = original;
      }
    };
  }, [page, isActive]);
}
