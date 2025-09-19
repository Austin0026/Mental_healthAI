'use client';

import { useState, useEffect, useRef, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { SendHorizontal } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

import { type ChatMessage } from '@/lib/types';
import { getInitialAssessmentAction, getAiResponseAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChatMessageBubble } from './chat-message';
import { Form, FormControl, FormField, FormItem } from '../ui/form';
import { MainSidebar } from '../layout/main-sidebar';
import { SidebarProvider } from '../ui/sidebar';

const chatSchema = z.object({
  message: z.string().min(1),
});

export function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm({
    resolver: zodResolver(chatSchema),
    defaultValues: {
      message: '',
    },
  });

  useEffect(() => {
    const getInitialMessage = async () => {
      const initialMessage = await getInitialAssessmentAction();
      setMessages([
        { id: uuidv4(), role: 'assistant', content: initialMessage },
      ]);
    };
    getInitialMessage();
  }, []);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  const onSubmit = (data: z.infer<typeof chatSchema>) => {
    const userMessage: ChatMessage = {
      id: uuidv4(),
      role: 'user',
      content: data.message,
    };
    setMessages((prev) => [...prev, userMessage]);
    form.reset();

    startTransition(async () => {
      const assistantResponse = await getAiResponseAction(data.message);
      const assistantMessage: ChatMessage = {
        id: uuidv4(),
        role: 'assistant',
        content: assistantResponse,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    });
  };

  return (
    <SidebarProvider>
      <div className="flex h-[calc(100vh-4rem)] w-full max-w-5xl overflow-hidden rounded-lg border bg-card/70 shadow-lg backdrop-blur-xl">
        <MainSidebar />
        <div className="flex flex-1 flex-col">
          <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
            <div className="mx-auto max-w-3xl space-y-6">
              {messages.map((message) => (
                <ChatMessageBubble key={message.id} {...message} />
              ))}
              {isPending && (
                <ChatMessageBubble id="thinking" role="assistant" content="Thinking..." isLoading />
              )}
            </div>
          </ScrollArea>
          <div className="border-t bg-card/50 p-4">
            <div className="mx-auto max-w-3xl">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-center gap-2">
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormControl>
                          <Input
                            placeholder="Type your message..."
                            autoComplete="off"
                            {...field}
                            disabled={isPending}
                            className="bg-background/80"
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <Button type="submit" size="icon" disabled={isPending}>
                    <SendHorizontal />
                    <span className="sr-only">Send</span>
                  </Button>
                </form>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
