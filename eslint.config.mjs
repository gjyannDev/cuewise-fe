import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const LIVEKIT_CLIENT = "livekit-client";
const LIVEKIT_COMPONENTS = "@livekit/components-react";
const MEDIA_KIT = ["src/hooks/media/**/*.{ts,tsx}", "src/lib/media.ts"];
const LIVE_ADAPTER = "src/modules/interviews/hooks/use-live-room.ts";
const LIVE_CONTAINER = "src/app/(app)/interviews/_components/LiveCall.tsx";

const livekitOnly = (...names) =>
  names.map((name) => ({
    name,
    message:
      name === LIVEKIT_CLIENT
        ? "livekit-client is imported only by the live call's adapter (use-live-room.ts)."
        : "@livekit/components-react is imported only by the live call container (LiveCall.tsx).",
  }));

const mediaKitPattern = {
  group: ["@/modules/*", "@/modules/**"],
  message: "The media kit is feature-agnostic: it must not import from a feature module.",
};

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // The media kit (devices, recording, playback) is feature-agnostic: it may never depend on a feature module, so any
  // feature can reuse it and features stay the only place that knows about interviews (interview-room spec, AC17).
  // Flat config replaces a rule's options when two blocks match one file, so each file gets exactly one block here.
  {
    files: MEDIA_KIT,
    rules: {
      "no-restricted-imports": [
        "error",
        { patterns: [mediaKitPattern], paths: livekitOnly(LIVEKIT_CLIENT, LIVEKIT_COMPONENTS) },
      ],
    },
  },
  // The live call (U8f): LiveKit stays behind two files, so the call's rules never depend on a vendor SDK.
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: [...MEDIA_KIT, LIVE_ADAPTER, LIVE_CONTAINER],
    rules: {
      "no-restricted-imports": ["error", { paths: livekitOnly(LIVEKIT_CLIENT, LIVEKIT_COMPONENTS) }],
    },
  },
  {
    files: [LIVE_ADAPTER],
    rules: { "no-restricted-imports": ["error", { paths: livekitOnly(LIVEKIT_COMPONENTS) }] },
  },
  {
    files: [LIVE_CONTAINER],
    rules: { "no-restricted-imports": ["error", { paths: livekitOnly(LIVEKIT_CLIENT) }] },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
