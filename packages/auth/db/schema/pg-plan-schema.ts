/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * pg-plan-schema.ts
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

import { pgTable, text, boolean, timestamp, integer } from 'drizzle-orm/pg-core'
import { createId } from '@paralleldrive/cuid2'

export const pgPlan = pgTable('plan', {
    id: text('id').$defaultFn(() => createId()).primaryKey(),
    name: text('name').notNull(),
    description: text('description'),
    priceId: text('price_id'),
    lookupKey: text('lookup_key'),
    annualDiscountPriceId: text('annual_discount_price_id'),
    annualDiscountLookupKey: text('annual_discount_lookup_key'),
    limits: text('limits').notNull().default('{}'),
    marketingFeatures: text('marketing_features').notNull().default('[]'),
    group: text('group'),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at').$defaultFn(() => new Date()).notNull(),
    updatedAt: timestamp('updated_at').$defaultFn(() => new Date()).notNull(),
})

export const pgPrice = pgTable('price', {
    id: text('id').$defaultFn(() => createId()).primaryKey(),
    priceId: text('price_id').unique(),
    planId: text('plan_id').references(() => pgPlan.id, { onDelete: 'cascade' }),
    active: boolean('active').notNull().default(true),
    unitAmount: integer('unit_amount'),
    currency: text('currency'),
    priceType: text('price_type'),
    pricingPlanInterval: text('pricing_plan_interval'),
    intervalCount: integer('interval_count'),
    metadata: text('metadata').notNull().default('{}'),
    createdAt: timestamp('created_at').$defaultFn(() => new Date()).notNull(),
    updatedAt: timestamp('updated_at').$defaultFn(() => new Date()).notNull(),
})
