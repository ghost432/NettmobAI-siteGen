/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * index.ts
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

import {drizzle as drizzleD1} from "drizzle-orm/d1";
import {schema} from "./schema";

export async function getCache() {
    const {getCloudflareContext} = await import("@opennextjs/cloudflare");
    const {env} = await getCloudflareContext({async: true});
    return (env as any).CACHE;
}

export async function getAuthDb() {
    // VPS/Docker path: use PostgreSQL via node-postgres with pg schema
    if (!process.env['CLOUDFLARE_ACCOUNT_ID']) {
        const {drizzle: drizzlePg} = await import("drizzle-orm/node-postgres");
        const pg = (await import('pg')).default;
        const pool = new pg.Pool({ connectionString: process.env['POSTGRES_URL'] });
        const pgSchema = await import('./pg-schema');
        return drizzlePg(pool, { schema: pgSchema as any }) as any;
    }

    // Cloudflare path: use D1
    const {getCloudflareContext} = await import("@opennextjs/cloudflare");
    const {env} = await getCloudflareContext({async: true});
    const isProduction = (process.env['ENVIRONMENT'] as string) === 'production';

    return drizzleD1((env as any).DATABASE, {
        schema,
        logger: !isProduction,
    });
}

// Re-export the drizzle-orm types and utilities from here for convenience
export * from "drizzle-orm";

// Re-export the feature schemas for use in other files
export * from "./schema/auth-schema";
export * from "./schema/plan-schema";
export * from "./schema/price-schema";
export * from "./schema/github-schema";
export * from "./schema";
