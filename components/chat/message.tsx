import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sparkles } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp?: string;
}

interface ChatMessageProps {
  message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === "user";

  return (
    <div
      className={cn(
        "flex w-full mb-6",
        isUser ? "justify-end" : "justify-start",
      )}
    >
      <div
        className={cn(
          "flex max-w-[85%] md:max-w-[75%] gap-4",
          isUser ? "flex-row-reverse" : "flex-row",
        )}
      >
        {!isUser && (
          <div className="shrink-0 mt-1">
            <div className="h-8 w-8 rounded-full flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-primary fill-primary/20 animate-pulse" />
            </div>
          </div>
        )}

        <div
          className={cn("flex flex-col", isUser ? "items-end" : "items-start")}
        >
          <div
            className={cn(
              "px-5 py-3 text-[15px] leading-relaxed",
              isUser
                ? "bg-secondary text-secondary-foreground rounded-4xl rounded-tr-sm"
                : "text-foreground pl-0",
            )}
          >
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: ({ children }) => (
                  <p className="mb-2 last:mb-0 whitespace-pre-wrap">
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc pl-4 mb-2">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal pl-4 mb-2">{children}</ol>
                ),
                li: ({ children }) => <li className="mb-1">{children}</li>,
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline"
                  >
                    {children}
                  </a>
                ),
                strong: ({ children }) => (
                  <span className="font-semibold">{children}</span>
                ),
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>

          {!isUser && <div className="flex items-center gap-2 mt-2 ml-1"></div>}
        </div>
      </div>
    </div>
  );
}
