import { SmartInbox } from '@/components/inbox/SmartInbox'

export default function InboxPage() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Smart Inbox</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Manage comments, replies, and messages from all channels in one place
        </p>
      </div>

      <SmartInbox />
    </div>
  )
}
