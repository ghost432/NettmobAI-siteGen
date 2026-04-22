/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * next.config.mjs
 * Copyright (C) 2025 Nextify Limited
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as
 * published by the Free Software Foundation, either version 3 of the
 * License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <https://www.gnu.org/licenses/>.
 *
 */

import { paraglideWebpackPlugin } from "@inlang/paraglide-js";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';

// Only init Cloudflare bindings in development (not in Docker/production)
if (!isProd) {
    const { initOpenNextCloudflareForDev } = await import("@opennextjs/cloudflare");
    initOpenNextCloudflareForDev();
}

// Dynamic import for bundle analyzer to handle ESM/CommonJS compatibility
const withBundleAnalyzer = (await import('@next/bundle-analyzer')).default({
    enabled: process.env.ANALYZE === 'true',
    openAnalyzer: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // Standalone output for Docker deployment — bundles all needed deps
    output: isProd ? 'standalone' : undefined,
    outputFileTracingRoot: path.join(__dirname, '../..'),
    transpilePackages: ["@libra/ui", "@libra/auth", "@libra/db", "@libra/api", "@libra/common"
        , "@libra/better-auth-cloudflare", "@libra/email","@libra/better-auth-stripe","@libra/shikicode"
    ,"@libra/sandbox"],
    pageExtensions: ['ts', 'tsx'],
    experimental: {
        reactCompiler: true,
        useCache: true,
    },
    // Skip TS/ESLint checks during production build (pre-generated paraglide files have untyped globalThis)
    typescript: {
        ignoreBuildErrors: isProd,
    },
    eslint: {
        ignoreDuringBuilds: isProd,
    },
    images: {
      loader: 'custom',
      loaderFile: './imageLoader.ts',
      remotePatterns: [
        {
          protocol: 'http',
          hostname: 'localhost',
          port: '3004',
          pathname: '/image/**',
        },
        {
            protocol: 'https',
            hostname: 'cdn.libra.dev',
            pathname: '/image/**',
        },
        {
            protocol: 'https',
            hostname: 'quantuminsightagency.com',
            pathname: '/image/**',
        }
      ],
    },
    webpack: (config) => {
        // Only run paraglide webpack plugin in development.
        // In production/Docker, we use the pre-generated paraglide messages.
        if (!isProd) {
            config.plugins.push(
                paraglideWebpackPlugin({
                    outdir: "./paraglide",
                    project: "./project.inlang",
                    strategy: ["cookie", "baseLocale"],
                    experimentalMiddlewareLocaleSplitting: false,
                    cookieDomain: 'localhost',
                })
            );
        }
        return config;
    },
    serverExternalPackages: ["@prisma/client", ".prisma/client", "postgres", "@libsql/isomorphic-ws", "jose", "@opennextjs/cloudflare", "wrangler"],
}

export default withBundleAnalyzer(nextConfig)
