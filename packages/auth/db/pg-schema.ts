/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * pg-schema.ts - PostgreSQL combined schema for VPS deployment
 * Copyright (C) 2025 Nextify Limited
 */

// Re-export pg schemas under both prefixed and standard names
// Standard names (user, session, etc.) are used by better-auth's drizzleAdapter
export {
    pgUser as user,
    pgSession as session,
    pgAccount as account,
    pgVerification as verification,
    pgOrganization as organization,
    pgMember as member,
    pgInvitation as invitation,
    pgSubscription as subscription,
} from './schema/pg-auth-schema'

export {
    pgPlan as plan,
    pgPrice as price,
} from './schema/pg-plan-schema'

// Also export with pg prefixes for explicit use
export * from './schema/pg-auth-schema'
export * from './schema/pg-plan-schema'
