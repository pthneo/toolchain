import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/dist/shared/lib/constants";

export default function config(
  phase: string | undefined,
  { defaultConfig }: { defaultConfig: NextConfig }
) {
  if (phase === PHASE_PRODUCTION_BUILD) {
    return {
      ...defaultConfig,
      images: {
        remotePatterns: [
          {
            protocol: "https",
            hostname: "assets.example.com",
            pathname: "**"
          }
        ]
      },
      reactCompiler: true
    };
  }
  return {
    ...defaultConfig,
    logging: {
      browserToTerminal: "warn"
    },
    typedRoutes: true,
    typedEnv: true,
    allowedDevOrigins: [
      "localhost",
      "*.local"
    ],
    images: {
      remotePatterns: [
        {
          protocol: "https",
          hostname: "s3.local",
          pathname: "**"
        }
      ]
    },
  };
}
