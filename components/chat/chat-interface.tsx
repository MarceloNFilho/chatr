"use client";

import * as React from "react";
import { ChatInput } from "./input-area";
import { ChatMessage, Message } from "./message";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Sparkles, RotateCcw } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { chatService } from "@/lib/chat-service";

export function ChatInterface() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const subscriptionRef = React.useRef<any>(null);

  const connect = React.useCallback(() => {
    const secret = process.env.NEXT_PUBLIC_DIRECT_LINE_SECRET;
    if (secret) {
      chatService.initialize({ secret });
    }

    if (subscriptionRef.current) {
      subscriptionRef.current.unsubscribe();
    }

    subscriptionRef.current = chatService.onActivity((activity: any) => {
      if (activity.type === "message" && activity.from.id !== "user") {
        const newMessage: Message = {
          id: activity.id,
          role: "assistant",
          content: activity.text,
          timestamp: new Date(activity.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setMessages((prev) => [...prev, newMessage]);
        setIsLoading(false);
      }
    });
  }, []);

  React.useEffect(() => {
    connect();
    return () => {
      if (subscriptionRef.current) subscriptionRef.current.unsubscribe();
    };
  }, [connect]);

  const handleReset = () => {
    setMessages([]);
    setIsLoading(false);
    chatService.end();
    connect();
  };

  const handleSendMessage = async (content: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, newMessage]);
    setIsLoading(true);

    chatService.sendMessage(content, { id: "user" });
  };

  React.useEffect(() => {
    if (scrollRef.current) {
      const scrollContainer = scrollRef.current.querySelector(
        "[data-radix-scroll-area-viewport]",
      );
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight;
      }
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full w-full relative">
      <div className="absolute top-4 right-4 z-50">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                onClick={handleReset}
                className="rounded-full bg-background/80 backdrop-blur-md shadow-xs hover:bg-background cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span className="sr-only">Reiniciar conversa</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Reiniciar conversa</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <div className="flex-1 overflow-hidden relative">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center px-4 animate-in fade-in duration-500">
            <div className="mb-8">
              <span className="text-4xl font-semibold bg-linear-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Olá!
              </span>
              <p className="text-2xl text-muted-foreground mt-2">
                Como posso ajudar você hoje?
              </p>
            </div>
          </div>
        ) : (
          <ScrollArea className="h-full" ref={scrollRef}>
            <div className="max-w-3xl mx-auto px-4 md:px-8 py-4 pb-4">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isLoading && (
                <div className="flex items-start gap-4 mb-6 animate-pulse">
                  <div className="shrink-0 mt-1">
                    <div className="h-8 w-8 rounded-full flex items-center justify-center">
                      <Sparkles className="h-6 w-6 text-primary fill-primary/20 animate-pulse" />
                    </div>
                  </div>
                  <div className="space-y-2 w-full max-w-md">
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                    <div className="h-4 bg-muted rounded w-1/2"></div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
        )}
      </div>

      <div className="flex-none p-4 w-full bg-background/50 backdrop-blur-sm z-10">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}
