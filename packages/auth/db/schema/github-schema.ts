/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * github-schema.ts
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
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import { organization } from './auth-schema'

export const githubInstallation = sqliteTable(
  'github_installation',
  {
    id: text('id').$defaultFn(() => createId()).primaryKey(),
    installationId: integer('installation_id').notNull().unique(),
    organizationId: text('organization_id')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    githubAccountId: integer('github_account_id').notNull(),
    githubAccountLogin: text('github_account_login').notNull(),
    githubAccountType: text('github_account_type').notNull(),
    permissions: text('permissions').notNull().default('{}'),
    repositorySelection: text('repository_selection').notNull(),
    isActive: integer('is_active', { mode: 'boolean' }).notNull().default(true),
    installedAt: integer('installed_at', { mode: 'timestamp' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp' })
      .$defaultFn(() => new Date())
      .notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp' })
      .$defaultFn(() => new Date())
      .notNull(),
  },
  (table) => [
    index('github_installation_organization_id_idx').on(table.organizationId),
    index('github_installation_installation_id_idx').on(table.installationId),
    index('github_installation_github_account_idx').on(table.githubAccountId),
    index('github_installation_org_active_idx').on(table.organizationId, table.isActive),
  ]
)

export const githubUserToken = sqliteTable(
  'github_user_token',
  {
    id: text('id').$defaultFn(() => createId()).primaryKey(),
    organizationId: text('organization_id')
      .notNull()
      .references(() => organization.id, { onDelete: 'cascade' }),
    githubUserId: integer('github_user_id').notNull(),
    githubUsername: text('github_username').notNull(),
    githubEmail: text('github_email'),
    accessToken: text('access_token').notNull(),
    refreshToken: text('refresh_token'),
    scope: text('scope').notNull(),
    tokenType: text('token_type').notNull().default('bearer'),
    expiresAt: integer('expires_at', { mode: 'timestamp' }),
    refreshTokenExpiresAt: integer('refresh_token_expires_at', { mode: 'timestamp' }),
    createdAt: integer('created_at', { mode: 'timestamp' })
      .$defaultFn(() => new Date())
      .notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp' })
      .$defaultFn(() => new Date())
      .notNull(),
  },
  (table) => [
    index('github_user_token_organization_idx').on(table.organizationId),
    index('github_user_token_github_user_idx').on(table.githubUserId),
    index('github_user_token_github_username_idx').on(table.githubUsername),
  ]
)
