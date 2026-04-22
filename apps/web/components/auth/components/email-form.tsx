/*
 * SPDX-License-Identifier: AGPL-3.0-only
 * email-form.tsx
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

'use client'

import { Button } from '@libra/ui/components/button'
import type React from 'react'
import { useId } from 'react'
import type { TurnstileState } from '../../../types/turnstile'
import * as m from '@/paraglide/messages'

interface EmailFormProps {
  email: string
  setEmail: (email: string) => void
  isSubmitting: boolean
  isGitHubLoading: boolean
  isEmailValid: boolean
  errorMessage: string | null
  handleSubmit: (e: React.FormEvent) => Promise<void>
  handleGitHubLogin: () => Promise<void>
  // Turnstile props (kept for interface compatibility)
  turnstileState: TurnstileState
  handleTurnstileSuccess: (token: string) => void
  handleTurnstileError: (error: string) => void
  handleTurnstileExpire: () => void
  handleTurnstileLoad: () => void
}

export default function EmailForm({
  email,
  setEmail,
  isSubmitting,
  isEmailValid,
  errorMessage,
  handleSubmit,
}: EmailFormProps) {
  const emailInputId = useId()
  const submitHelpId = useId()

  return (
    <div className='' role="main" aria-labelledby="auth-form-title">
      <div className='flex flex-col p-6 space-y-1.5'>
        <h3 id="auth-form-title" className='font-semibold tracking-tight text-2xl'>{m["auth.email_form.title"]()}</h3>
        <p className='text-sm text-muted-foreground/90' id="auth-form-subtitle">{m["auth.email_form.subtitle"]()}</p>
      </div>

      <div className='p-6 pt-0 grid gap-5' role="form" aria-labelledby="auth-form-title" aria-describedby="auth-form-subtitle">

        <div className='grid gap-2' role="group" aria-label="Email authentication">
          <label
            className='text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
            htmlFor={emailInputId}
          >
            {m["auth.email_form.email_label"]()}
          </label>
          <input
            className='flex h-9 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-colors'
            id={emailInputId}
            placeholder={m["auth.email_form.email_placeholder"]()}
            type='email'
            value={email}
            onChange={(e) => {
              setEmail(e.target.value)
            }}
            disabled={isSubmitting}
            autoComplete='email'
            aria-required="true"
            aria-invalid={!isEmailValid && email.length > 0}
            aria-describedby={`${emailInputId}-help ${errorMessage ? `${emailInputId}-error` : ''}`}
          />

          {errorMessage && (
            <div className='flex items-start gap-3 mt-3 p-3.5 text-sm text-destructive bg-destructive/8 border border-destructive/15 rounded-md transition-all duration-200' role='alert' aria-live='assertive'>
              <svg
                className='h-4 w-4 shrink-0 mt-0.5'
                fill='currentColor'
                viewBox='0 0 20 20'
                aria-hidden='true'
              >
                <path
                  fillRule='evenodd'
                  d='M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z'
                  clipRule='evenodd'
                />
              </svg>
              <div className='flex-1'>
                <div className='font-medium mb-1'>{m["auth.email_form.authentication_error"]()}</div>
                <div className='text-xs opacity-90'>{errorMessage}</div>
              </div>
            </div>
          )}
        </div>

      </div>

      <div className='flex flex-col items-center p-6 pt-0 space-y-3'>
        <Button
          variant="default"
          size="default"
          type='button'
          onClick={(e) => {
            handleSubmit(e)
          }}
          disabled={!isEmailValid || isSubmitting}
          className='w-full font-medium transition-all duration-200 disabled:opacity-50'
          aria-describedby={submitHelpId}
        >
          {isSubmitting ? (
            <div className='flex items-center gap-2'>
              <svg
                className='h-4 w-4 animate-spin'
                fill='none'
                viewBox='0 0 24 24'
                aria-hidden='true'
              >
                <circle
                  className='opacity-25'
                  cx='12'
                  cy='12'
                  r='10'
                  stroke='currentColor'
                  strokeWidth='4'
                />
                <path
                  className='opacity-75'
                  fill='currentColor'
                  d='m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                />
              </svg>
              <span>{m["auth.email_form.sending"]()}</span>
            </div>
          ) : (
            m["auth.email_form.send_link"]()
          )}
        </Button>

        {!isEmailValid && !isSubmitting && (
          <div id={submitHelpId} className='text-xs text-muted-foreground text-center'>
            {m["auth.email_form.email_required"]()}
          </div>
        )}
      </div>
    </div>
  )
}
