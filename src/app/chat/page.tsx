import { ChatInterface } from '@/components/chat/chat-interface';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function ChatPage() {
  const bgImage = PlaceHolderImages.find((p) => p.id === 'chat-background');
  return (
    <div className="relative h-screen w-full">
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.description}
          fill
          className="object-cover"
          data-ai-hint={bgImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      <main className="relative z-10 flex h-screen flex-col items-center justify-center p-4">
        <ChatInterface />
      </main>
    </div>
  );
}
