import { cn } from '@/lib/utils';
import { ChatAvatar } from './chat-avatar';

interface ChatMessageBubbleProps {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isLoading?: boolean;
}

export function ChatMessageBubble({
  role,
  content,
  isLoading,
}: ChatMessageBubbleProps) {
  const isAssistant = role === 'assistant';

  return (
    <div
      className={cn('flex items-start gap-4', {
        'justify-end': !isAssistant,
      })}
    >
      {isAssistant && <ChatAvatar role="assistant" />}
      <div
        className={cn(
          'max-w-xl rounded-lg px-4 py-3 text-sm shadow-sm',
          isAssistant
            ? 'bg-card text-card-foreground rounded-bl-none'
            : 'bg-primary text-primary-foreground rounded-br-none'
        )}
      >
        {isLoading ? (
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-current" style={{ animationDelay: '0s' }}></span>
            <span className="h-2 w-2 animate-pulse rounded-full bg-current" style={{ animationDelay: '0.2s' }}></span>
            <span className="h-2 w-2 animate-pulse rounded-full bg-current" style={{ animationDelay: '0.4s' }}></span>
          </div>
        ) : (
          <p className="whitespace-pre-wrap">{content}</p>
        )}
      </div>
      {!isAssistant && <ChatAvatar role="user" />}
    </div>
  );
}
