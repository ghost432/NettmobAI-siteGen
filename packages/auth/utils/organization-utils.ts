/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * organization-utils.ts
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

import { createId } from '@paralleldrive/cuid2'
import { eq, sql } from 'drizzle-orm'
import { getAuthDb } from '../db'

const isVPS = !process.env['CLOUDFLARE_ACCOUNT_ID']

async function getTables() {
  if (isVPS) {
    // VPS: use pg schema — timestamp() columns serialize Date correctly for PostgreSQL
    return import('../db/pg-schema')
  }
  // Cloudflare: use SQLite schema — integer({mode:'timestamp'}) for D1
  return import('../db')
}

/**
 * Get the user's active organization.
 * If the user doesn't have an organization, create a default one.
 */
export async function getActiveOrganization(userId: string) {
  const db = await getAuthDb()
  const tables = await getTables()
  const memberTable = (tables as any).member
  const organizationTable = (tables as any).organization
  const userTable = (tables as any).user

  const userMembers = await db
    .select()
    .from(memberTable)
    .where(eq(memberTable.userId, userId))

  if (!userMembers || userMembers.length === 0) {
    const users = await db
      .select()
      .from(userTable)
      .where(eq(userTable.id, userId))

    const userData = users[0]
    if (!userData) {
      throw new Error(`User not found: ${userId}`)
    }

    let orgName = 'My Organization'
    if (userData.email) {
      const emailPrefix = userData.email.split('@')[0]
      orgName = `${emailPrefix}'s Organization`
    } else if (userData.name) {
      orgName = `${userData.name}'s Organization`
    }

    const orgId = createId()
    await db.insert(organizationTable).values({
      id: orgId,
      name: orgName,
      slug: `${userId}-org`,
      createdAt: new Date(),
    })
    await db.insert(memberTable).values({
      id: createId(),
      organizationId: orgId,
      userId: userId,
      role: 'owner',
      createdAt: new Date(),
    })

    // On VPS: auto-provision FREE subscription limit so dashboard works immediately
    if (isVPS) {
      try {
        await db.execute(sql`
          INSERT INTO subscription_limit (
            id, organization_id, plan_name, plan_id,
            ai_nums, enhance_nums, upload_limit, deploy_limit,
            seats, project_nums, is_active, period_start, period_end, billing_interval
          ) VALUES (
            ${createId()}, ${orgId}, 'FREE', 'plan-free',
            10, 5, 100, 10, 1, 3, true,
            NOW(), NOW() + INTERVAL '1 month', 'month'
          ) ON CONFLICT DO NOTHING
        `)
      } catch (_) {
        // Non-fatal: subscription limit can be created later
      }
    }

    return { id: orgId, stripeCustomerId: userData.stripeCustomerId }
  }

  const firstMember = userMembers[0]
  if (!firstMember) {
    throw new Error('Could not retrieve organization membership')
  }

  return { id: firstMember.organizationId }
}
