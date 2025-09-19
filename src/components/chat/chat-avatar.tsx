import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Feather, User } from 'lucide-react';

interface ChatAvatarProps {
  role: 'user' | 'assistant';
}

export function ChatAvatar({ role }: ChatAvatarProps) {
  const isAssistant = role === 'assistant';

  const botAvatar = PlaceHolderImages.find(p => p.id === 'bot-avatar');
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

  return (
    <Avatar className="h-8 w-8">
      {isAssistant ? (
        <>
          <AvatarImage src={botAvatar?.imageUrl} alt="Bot" data-ai-hint={botAvatar?.imageHint} />
          <AvatarFallback className="bg-primary/20 text-primary">
            <Feather className="h-4 w-4" />
          </AvatarFallback>
        </>
      ) : (
        <>
          <AvatarImage src={userAvatar?.imageUrl} alt="User" data-ai-hint={userAvatar?.imageHint} />
          <AvatarFallback className="bg-accent/50 text-foreground">
            <User className="h-4 w-4" />
          </AvatarFallback>
        </>
      )}
    </Avatar>
  );
}
