'use client'

import { useActionState } from 'react'
import cn from 'clsx'

import { sign, type SignState } from './actions'
import type { GuestbookEntry } from './_store'
import { formatDate } from './_styles'

// Fields sit flush inside the form's single border, split by hairlines.
const fieldClassName =
  'block w-full min-w-0 bg-transparent px-3 py-2 text-sm leading-5 text-rurikon-600 placeholder:text-rurikon-300 outline-none'

export function Guestbook({ entries }: { entries: GuestbookEntry[] }) {
  const [state, formAction, pending] = useActionState<SignState, FormData>(
    sign,
    { status: 'idle' },
  )
  const values = state.status === 'error' ? state.values : undefined

  return (
    <div>
      <form
        action={formAction}
        className={cn(
          'mb-14 overflow-hidden rounded-sm border bg-white transition-colors',
          state.status === 'error'
            ? 'border-red-300'
            : 'border-rurikon-border focus-within:border-rurikon-200',
        )}
      >
        <label className='sr-only' htmlFor='guestbook-message'>
          Message
        </label>
        <textarea
          id='guestbook-message'
          name='message'
          required
          maxLength={500}
          rows={3}
          placeholder='Leave a message…'
          defaultValue={values?.message}
          className={cn(
            fieldClassName,
            // Grow with the content, from three lines up to 60% of the viewport.
            'py-2.5 field-sizing-content min-h-[calc(3lh+1.25rem)] max-h-[60vh] resize-none',
          )}
        />
        <div className='flex flex-col sm:flex-row border-t border-rurikon-border divide-y sm:divide-y-0 sm:divide-x divide-rurikon-border'>
          <label className='sr-only' htmlFor='guestbook-name'>
            Name
          </label>
          <input
            id='guestbook-name'
            name='name'
            maxLength={60}
            autoComplete='name'
            placeholder='Name (optional)'
            defaultValue={values?.name}
            className={fieldClassName}
          />
          <label className='sr-only' htmlFor='guestbook-email'>
            Email
          </label>
          <input
            id='guestbook-email'
            name='email'
            type='email'
            maxLength={254}
            autoComplete='email'
            placeholder='Email (optional, private)'
            defaultValue={values?.email}
            className={fieldClassName}
          />
        </div>
        {/* Honeypot for bots. */}
        <input
          name='website'
          tabIndex={-1}
          autoComplete='off'
          aria-hidden
          className='hidden'
        />
        <div className='flex items-center justify-between gap-3 border-t border-rurikon-border bg-rurikon-50/40 pl-3'>
          <p
            aria-live='polite'
            className={cn(
              'text-xs leading-5',
              state.status === 'error' ? 'text-red-700' : 'text-rurikon-300',
            )}
          >
            {state.status === 'error'
              ? state.error
              : state.status === 'success'
                ? 'Thanks!'
                : 'Your email is only visible to me.'}
          </p>
          <button
            type='submit'
            disabled={pending}
            className='shrink-0 select-none px-3 py-2 text-sm leading-5 text-rurikon-500 outline-none transition-colors hover:text-rurikon-800 focus-visible:text-rurikon-800 focus-visible:underline underline-offset-4 disabled:text-rurikon-300'
          >
            {pending ? 'Sending…' : 'Send'}
          </button>
        </div>
      </form>

      {entries.length ? (
        <ul className='flex flex-col gap-7'>
          {entries.map((entry) => (
            <li key={entry.id}>
              <p className='whitespace-pre-wrap break-words text-rurikon-600'>
                {entry.message}
              </p>
              <p className='text-rurikon-300 font-serif'>
                {entry.name ? <span>{entry.name}, </span> : null}
                {/* Dates use the sans, like the thoughts list: Kyoto's
                    italic 1 reads too much like an l. */}
                <time
                  dateTime={entry.createdAt}
                  className='font-sans not-italic tabular-nums tracking-tight'
                >
                  {formatDate(entry.createdAt)}
                </time>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className='text-rurikon-300 font-serif'>No messages.</p>
      )}
    </div>
  )
}
