/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * email-otp-plugin.ts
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

import { sendEmail } from '@libra/email'
import { emailOTP } from 'better-auth/plugins'

function buildOtpHtml(otp: string, type: 'sign-in' | 'email-verification') {
  const isSignIn = type === 'sign-in'
  const heading = isSignIn ? 'Your sign-in code' : 'Verify your email'
  const body = isSignIn
    ? 'Use the code below to complete your sign-in to Nettmob AI.'
    : 'Use the code below to verify your email address for Nettmob AI.'

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<meta name="x-apple-disable-message-reformatting">
<title>${heading}</title>
</head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:'Segoe UI',Tahoma,Geneva,Verdana,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:48px 20px;">
<tr><td align="center">
<table width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 32px rgba(15,23,42,0.10);">

  <!-- Header -->
  <tr>
    <td style="background:linear-gradient(135deg,#0f172a 0%,#1e3a5f 100%);padding:36px 48px;text-align:center;">
      <table cellpadding="0" cellspacing="0" style="margin:0 auto;">
        <tr>
          <td>
            <span style="font-size:11px;font-weight:700;letter-spacing:3px;color:#94a3b8;text-transform:uppercase;display:block;margin-bottom:6px;">Powered by</span>
            <span style="font-size:30px;font-weight:800;letter-spacing:-1px;color:#ffffff;">Nettmob<span style="color:#6366f1;"> AI</span></span>
          </td>
        </tr>
      </table>
    </td>
  </tr>

  <!-- Accent bar -->
  <tr><td style="height:4px;background:linear-gradient(90deg,#6366f1,#8b5cf6,#a78bfa);"></td></tr>

  <!-- Body -->
  <tr>
    <td style="padding:44px 48px 32px;">
      <h2 style="margin:0 0 12px;color:#0f172a;font-size:22px;font-weight:700;line-height:1.3;">${heading}</h2>
      <p style="margin:0 0 32px;color:#64748b;font-size:15px;line-height:1.7;">${body}</p>

      <!-- OTP Box -->
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:32px;">
        <tr>
          <td style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:12px;padding:28px 24px;text-align:center;">
            <span style="display:block;font-size:13px;font-weight:600;letter-spacing:2px;color:#94a3b8;text-transform:uppercase;margin-bottom:14px;">Verification Code</span>
            <span style="font-size:42px;font-weight:800;letter-spacing:14px;color:#0f172a;font-family:'Courier New',Courier,monospace;">${otp}</span>
          </td>
        </tr>
      </table>

      <!-- Expiry notice -->
      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
        <tr>
          <td style="background:#fef3c7;border-left:4px solid #f59e0b;border-radius:0 8px 8px 0;padding:12px 16px;">
            <span style="color:#92400e;font-size:13px;font-weight:600;">&#9200; Expires in 10 minutes</span>
          </td>
        </tr>
      </table>

      <p style="margin:0;color:#94a3b8;font-size:13px;line-height:1.6;">
        If you didn't request this code, you can safely ignore this email. Your account remains secure.
      </p>
    </td>
  </tr>

  <!-- Divider -->
  <tr><td style="padding:0 48px;"><div style="border-top:1px solid #e2e8f0;"></div></td></tr>

  <!-- Footer -->
  <tr>
    <td style="background:#f8fafc;padding:24px 48px;text-align:center;">
      <p style="margin:0 0 8px;color:#94a3b8;font-size:12px;">
        &copy; 2026 Nettmob AI &mdash; All rights reserved
      </p>
      <p style="margin:0;font-size:12px;">
        <a href="https://cloud.neuralsphereagency.com/privacy" style="color:#6366f1;text-decoration:none;">Privacy Policy</a>
        &nbsp;&middot;&nbsp;
        <a href="https://cloud.neuralsphereagency.com/terms" style="color:#6366f1;text-decoration:none;">Terms of Service</a>
        &nbsp;&middot;&nbsp;
        <a href="mailto:contact@neuralsphereagency.com" style="color:#6366f1;text-decoration:none;">Contact</a>
      </p>
    </td>
  </tr>

</table>
</td></tr>
</table>
</body>
</html>`
}

export const emailOTPPlugin = emailOTP({
  otpLength: 6,
  expiresIn: 600,
  async sendVerificationOTP({ email, otp, type }) {
    const isSignIn = type === 'sign-in'
    await sendEmail({
      to: email,
      subject: isSignIn ? 'Your Nettmob AI sign-in code' : 'Verify your Nettmob AI account',
      html: buildOtpHtml(otp, isSignIn ? 'sign-in' : 'email-verification'),
      fromName: 'Nettmob AI',
    })
  },
})
