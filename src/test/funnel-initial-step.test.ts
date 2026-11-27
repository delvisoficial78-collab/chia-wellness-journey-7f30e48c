import { describe, expect, it } from "vitest";

import { mountFunnel } from "@/lib/funnel-engine";

describe("quiz opening step", () => {
  it("starts with the gender question", () => {
    const previousUrl = window.location.href;
    const shell = document.createElement("main");
    const bar = document.createElement("div");
    document.body.append(shell, bar);
    window.history.replaceState({}, "", "/?debug");

    const dispose = mountFunnel(shell, bar);
    const debugApi = (window as unknown as { __funnel?: { steps: () => string[] } })["__funnel"];
    const firstStep = debugApi?.steps()[0];

    dispose();
    shell.remove();
    bar.remove();
    window.history.replaceState({}, "", previousUrl);

    expect(firstStep).toBe("0. genero (quiz)");
  });
});