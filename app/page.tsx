"use client";

import * as React from "react";
import { ChatInterface } from "@/components/chat/chat-interface";

export default function Home() {
  return (
    <div className="flex h-screen overflow-hidden bg-background text-foreground font-sans">
      <main className="flex-1 flex flex-col h-full relative overflow-hidden">
        <div className="flex-1 h-full w-full">
          <ChatInterface />
        </div>
      </main>
    </div>
  );
}
