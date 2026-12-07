import { apiClient } from "@/lib/api/api.client";

import { LIVE_TOKEN_TIMEOUT_MS } from "../constants";
import { liveTokenResponseSchema } from "../schemas/interviews.schema";
import type { LiveToken } from "../types/interviews.types";

/** The live call's token: one POST per join, through the /api forwarder like every service. Never cached or stored. */
class LiveService {
  private readonly basePath = "/interviews";

  async token(id: string, signal?: AbortSignal): Promise<LiveToken> {
    const data = await apiClient.post<unknown>(
      `${this.basePath}/${encodeURIComponent(id)}/live-token`,
      undefined,
      {
        timeout: LIVE_TOKEN_TIMEOUT_MS,
        signal,
      },
    );
    return liveTokenResponseSchema.parse(data);
  }
}

export const liveService = new LiveService();
