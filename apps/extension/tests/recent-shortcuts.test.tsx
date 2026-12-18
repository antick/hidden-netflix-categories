import { describe, expect, test } from "bun:test";
import { act } from "react";
import { CategoryBrowser } from "../components/CategoryBrowser";
import { getAncestorIds } from "../lib/categories";
import { DEFAULT_PREFERENCES } from "../lib/preferences";
import type { ExtensionPreferences } from "../lib/types";
import { renderInDom } from "./helpers/dom";

const noop = () => {};

function renderBrowser(prefs: Partial<ExtensionPreferences>) {
  return renderInDom(
    <CategoryBrowser
      prefs={{ ...DEFAULT_PREFERENCES, ...prefs }}
      onFavorite={noop}
      onHide={noop}
      onUnhide={noop}
      onRestoreHidden={noop}
      onUnmarkEmpty={noop}
      onClearEmpty={noop}
      onClearRecent={noop}
      onOpened={async () => {}}
    />,
    {
      browser: {
        tabs: { query: async () => [{ id: 1 }], update: async () => {} },
      },
    },
  );
}

const RECENT = [
  "australian-comedies",
  "90-minute-movies",
  "australian-crime-dramas",
  "international",
];

describe("getAncestorIds", () => {
  test("lists parents from the root down", () => {
    expect(getAncestorIds("australian-comedies")).toEqual([
      "international",
      "australian",
    ]);
  });

  test("is empty for top-level and unknown ids", () => {
    expect(getAncestorIds("international")).toEqual([]);
    expect(getAncestorIds("does-not-exist")).toEqual([]);
  });
});

describe("recently opened shortcuts", () => {
  test("are hidden when nothing has been opened", async () => {
    const { document, cleanup } = await renderBrowser({});
    try {
      expect(
        document.querySelector('[aria-label="Recently opened"]'),
      ).toBeNull();
    } finally {
      await cleanup();
    }
  });

  test("show the three newest and link to the full list", async () => {
    const { document, cleanup } = await renderBrowser({
      recentCategories: RECENT,
    });
    try {
      const section = document.querySelector('[aria-label="Recently opened"]');
      expect(section).not.toBeNull();
      const names = [
        ...section!.querySelectorAll('button[aria-label$="in this tab"]'),
      ].map((button) => button.getAttribute("aria-label"));
      expect(names).toEqual([
        "Open Australian Comedies in this tab",
        "Open 90-Minute Movies in this tab",
        "Open Australian Crime Dramas in this tab",
      ]);

      const seeAll = [...section!.querySelectorAll("button")].find(
        (button) => button.textContent === "See all 4",
      );
      expect(seeAll).toBeDefined();
      await act(async () => {
        seeAll!.click();
      });
      expect(
        document
          .querySelector('button[aria-label="Recent"]')
          ?.getAttribute("aria-pressed"),
      ).toBe("true");
    } finally {
      await cleanup();
    }
  });

  test("open the list at the last opened category and mark it", async () => {
    const { document, cleanup } = await renderBrowser({
      recentCategories: RECENT,
    });
    try {
      for (const name of ["International", "Australian"]) {
        expect(
          document.querySelector(`button[aria-label="Collapse ${name}"]`),
        ).not.toBeNull();
      }
      const marked = document.querySelectorAll("[data-last-opened]");
      expect(marked).toHaveLength(1);
      expect(marked[0]?.textContent).toContain("Australian Comedies");
    } finally {
      await cleanup();
    }
  });

  test("keep groups expanded across tab switches", async () => {
    const { document, cleanup } = await renderBrowser({});
    const click = (selector: string) =>
      act(async () => {
        document.querySelector<HTMLButtonElement>(selector)!.click();
      });
    try {
      await click('button[aria-label="Expand Featured Collections"]');
      await click('button[aria-label="Favorites"]');
      await click('button[aria-label="All categories"]');
      expect(
        document.querySelector(
          'button[aria-label="Collapse Featured Collections"]',
        ),
      ).not.toBeNull();
    } finally {
      await cleanup();
    }
  });
});
