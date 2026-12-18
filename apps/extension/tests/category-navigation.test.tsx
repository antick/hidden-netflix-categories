import { expect, test } from "bun:test";
import { act } from "react";
import { CategoryBrowser } from "../components/CategoryBrowser";
import { DEFAULT_PREFERENCES } from "../lib/preferences";
import { renderInDom } from "./helpers/dom";

test("category selection is saved before navigation can close the popup", async () => {
  const navigations: unknown[] = [];
  let finishSave!: () => void;
  let selections = 0;
  const saved = new Promise<void>((resolve) => {
    finishSave = resolve;
  });
  const noop = () => {};
  const { document, cleanup } = await renderInDom(
    <CategoryBrowser
      prefs={DEFAULT_PREFERENCES}
      onFavorite={noop}
      onHide={noop}
      onUnhide={noop}
      onRestoreHidden={noop}
      onUnmarkEmpty={noop}
      onClearEmpty={noop}
      onClearRecent={noop}
      onOpened={async () => {
        selections++;
        await saved;
      }}
    />,
    {
      browser: {
        tabs: {
          query: async () => [{ id: 7 }],
          update: async (...args: unknown[]) => {
            navigations.push(args);
          },
        },
      },
    },
  );
  try {
    const button = document.querySelector<HTMLButtonElement>(
      'button[aria-label$="in this tab"]',
    );
    expect(button).not.toBeNull();
    await act(async () => {
      button!.click();
    });
    expect(selections).toBe(1);
    expect(navigations).toEqual([]);
    await act(async () => {
      finishSave();
      await saved;
    });
    expect(navigations).toHaveLength(1);
  } finally {
    finishSave();
    await cleanup();
  }
});
