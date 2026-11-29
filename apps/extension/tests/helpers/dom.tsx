import { parseHTML } from "linkedom";
import { act, type ReactNode } from "react";
import { createRoot } from "react-dom/client";

/**
 * Renders into a linkedom document with the given extra globals installed,
 * and returns a cleanup that unmounts and restores the previous globals.
 */
export async function renderInDom(
  element: ReactNode,
  extraGlobals: Record<string, unknown> = {},
) {
  const { window, document } = parseHTML(
    "<html><body><div id='root'></div></body></html>",
  );
  const globals: Record<string, unknown> = {
    window,
    document,
    IS_REACT_ACT_ENVIRONMENT: true,
    ...extraGlobals,
  };
  const originals = new Map(
    Object.keys(globals).map((key) => [
      key,
      Object.getOwnPropertyDescriptor(globalThis, key),
    ]),
  );
  for (const [key, value] of Object.entries(globals)) {
    Object.defineProperty(globalThis, key, {
      configurable: true,
      writable: true,
      value,
    });
  }
  const root = createRoot(document.getElementById("root")!);
  await act(async () => {
    root.render(element);
  });
  const cleanup = async () => {
    await act(async () => {
      root.unmount();
    });
    for (const [key, original] of originals) {
      if (original) Object.defineProperty(globalThis, key, original);
      else Reflect.deleteProperty(globalThis, key);
    }
  };
  return { document, cleanup };
}
