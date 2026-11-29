import { alternates } from '@/app/_site'

import { getEntries } from './_store'
import { Guestbook } from './guestbook'

export const metadata = {
  title: 'Guestbook',
  alternates: alternates('/guestbook'),
}

// Served static, and rebuilt when the entries change: signing and moderating
// call `revalidatePath('/guestbook')`. The hourly fallback catches edits made
// directly in Redis.
export const revalidate = 3600

export default async function Page() {
  const entries = await getEntries()

  return (
    <div>
      <h1 className='font-semibold mb-7 text-rurikon-600 text-balance'>
        Guestbook
      </h1>
      <Guestbook entries={entries} />
    </div>
  )
}
