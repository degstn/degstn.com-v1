import { notFound } from 'next/navigation'
import EntryView from './_components/EntryView'
import { entries } from './_lib/entries'

// /words opens on the newest entry. Each entry also has an address of its
// own, /words/{slug}, which is the one to share.
export default function WordsPage() {
  const newest = entries[0]
  if (!newest) notFound()
  return <EntryView entry={newest} />
}
