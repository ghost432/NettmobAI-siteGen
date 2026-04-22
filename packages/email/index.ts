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

import nodemailer from 'nodemailer'
import { env } from './env.mjs'

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST || 'smtp.ionos.fr',
  port: env.SMTP_PORT || 465,
  secure: true,
  auth: {
    user: env.SMTP_USER || env.SMTP_FROM_EMAIL,
    pass: env.SMTP_PASS,
  },
})

export async function sendEmail({
  to,
  subject,
  html,
  fromName,
}: {
  to: string
  subject: string
  html: string
  fromName?: string
}) {
  const name = fromName || env.SMTP_FROM_NAME || 'Nettmob AI'
  const email = env.SMTP_FROM_EMAIL || env.SMTP_USER || 'noreply@neuralsphereagency.com'

  await transporter.sendMail({
    from: `"${name}" <${email}>`,
    to,
    subject,
    html,
  })
}

// Keep Resend export for backward compatibility (other non-OTP emails)
import { Resend } from 'resend'
export const resend = new Resend(env.RESEND_API_KEY ?? 'no-key-configured')

export * from './utils/email'
