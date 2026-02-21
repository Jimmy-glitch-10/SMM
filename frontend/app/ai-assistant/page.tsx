import { AIAssistantChat } from '@/components/ai-assistant/AIAssistantChat'
import { ContentSuggestions } from '@/components/ai-assistant/ContentSuggestions'

export default function AIAssistantPage() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">AI Assistant</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Get intelligent suggestions for content creation and optimization
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AIAssistantChat />
        </div>
        <ContentSuggestions />
      </div>
    </div>
  )
}
