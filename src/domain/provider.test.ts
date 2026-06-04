import { describe, expect, it } from "vitest";

import {
  getProviderCapabilities,
  officialEndpointForProvider,
  OLLAMA_PROVIDER_KIND,
} from "./provider";

describe("provider metadata", () => {
  it("uses Ollama's native generate endpoint by default", () => {
    expect(officialEndpointForProvider(OLLAMA_PROVIDER_KIND)).toBe(
      "http://127.0.0.1:11434/api/generate",
    );
  });

  it("describes Ollama as a local generate provider with chat completions compatibility", () => {
    expect(getProviderCapabilities(OLLAMA_PROVIDER_KIND)).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          label: "Ollama generate",
          detail: expect.stringContaining("/api/generate"),
        }),
      ]),
    );
  });
});
