import { beforeEach, describe, expect, it, vi } from "vitest";

import { apiClient } from "@/lib/api/api.client";
import { LIVE_TOKEN_TIMEOUT_MS } from "@/modules/interviews/constants";
import { liveService } from "@/modules/interviews/services/live.services";
import { ZodError } from "zod";

vi.mock("@/lib/api/api.client", () => ({ apiClient: { post: vi.fn() } }));

const post = vi.mocked(apiClient.post);

const ID = "0b7c2f4e-5d1a-4c3b-9e8f-1a2b3c4d5e6f";
const TOKEN = {
  url: "wss://example.livekit.cloud",
  token: "jwt-value",
  room: "interview-room",
  expires_at: "2026-12-07T10:10:00Z",
};

beforeEach(() => post.mockReset());

describe("liveService.token", () => {
  it("posts to the live-token path with the timeout and signal, and returns the four fields (AC3)", async () => {
    post.mockResolvedValue(TOKEN);
    const signal = new AbortController().signal;

    await expect(liveService.token(ID, signal)).resolves.toEqual(TOKEN);

    expect(post).toHaveBeenCalledWith(
      `/interviews/${ID}/live-token`,
      undefined,
      {
        timeout: LIVE_TOKEN_TIMEOUT_MS,
        signal,
      },
    );
  });

  it("rejects a body without a token", async () => {
    post.mockResolvedValue({
      url: TOKEN.url,
      room: TOKEN.room,
      expires_at: TOKEN.expires_at,
    });

    await expect(liveService.token(ID)).rejects.toBeInstanceOf(ZodError);
  });
});
