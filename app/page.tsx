import { redirect } from 'next/navigation'

// The real home lives at /home; this keeps the old address and the login redirect working.
export default function Root() {
  redirect('/home')
}
