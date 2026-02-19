"use client";

import * as React from "react";
import {
  MessageSquarePlus,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  History,
  HelpCircle,
  Activity,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  isOpen: boolean;
  toggleSidebar: () => void;
}

export function Sidebar({ className, isOpen, toggleSidebar }: SidebarProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col h-full bg-muted/30 transition-all duration-300 ease-in-out border-r",
        isOpen ? "w-[280px]" : "w-[60px]",
        className,
      )}
    >
      <div className="flex items-center justify-between p-4 h-14">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="text-muted-foreground hover:text-foreground"
              >
                <PanelLeftOpen
                  className={cn(
                    "h-5 w-5 transition-transform",
                    isOpen && "rotate-180",
                  )}
                />
                <span className="sr-only">Toggle Sidebar</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent side="right">
              {isOpen ? "Close sidebar" : "Open sidebar"}
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>

        {isOpen && (
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 text-muted-foreground hover:text-foreground"
          >
            <MessageSquarePlus className="h-5 w-5" />
          </Button>
        )}
      </div>

      <div className="flex-1 overflow-hidden py-2">
        {isOpen ? (
          <div className="px-4">
            <div className="text-xs font-medium text-muted-foreground mb-4 pl-2">
              Recent
            </div>
            <ScrollArea className="h-[calc(100vh-10rem)]">
              <div className="space-y-1">
                {Array.from({ length: 15 }).map((_, i) => (
                  <Button
                    key={i}
                    variant="ghost"
                    className="w-full justify-start text-sm font-normal text-muted-foreground hover:text-foreground h-9 px-2 overflow-hidden text-ellipsis whitespace-nowrap"
                  >
                    <History className="mr-2 h-4 w-4 shrink-0" />
                    <span className="truncate">Conversation Topic {i + 1}</span>
                  </Button>
                ))}
              </div>
            </ScrollArea>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-4 pt-4">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-muted-foreground"
                  >
                    <MessageSquarePlus className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right">New Chat</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        )}
      </div>

      <div className="mt-auto p-2 border-t bg-muted/10">
        <div
          className={cn(
            "flex flex-col gap-1",
            isOpen ? "items-start" : "items-center",
          )}
        >
          <Button
            variant="ghost"
            size={isOpen ? "sm" : "icon"}
            className={cn(
              "w-full justify-start text-muted-foreground",
              !isOpen && "justify-center",
            )}
          >
            <HelpCircle className={cn("h-5 w-5", isOpen && "mr-2")} />
            {isOpen && <span>Help</span>}
          </Button>
          <Button
            variant="ghost"
            size={isOpen ? "sm" : "icon"}
            className={cn(
              "w-full justify-start text-muted-foreground",
              !isOpen && "justify-center",
            )}
          >
            <Activity className={cn("h-5 w-5", isOpen && "mr-2")} />
            {isOpen && <span>Activity</span>}
          </Button>
          <Button
            variant="ghost"
            size={isOpen ? "sm" : "icon"}
            className={cn(
              "w-full justify-start text-muted-foreground",
              !isOpen && "justify-center",
            )}
          >
            <Settings className={cn("h-5 w-5", isOpen && "mr-2")} />
            {isOpen && <span>Settings</span>}
          </Button>
        </div>

        {isOpen && (
          <div className="mt-4 px-2 pb-2 flex items-center gap-2 cursor-pointer hover:bg-muted/50 rounded-lg p-2 transition-colors">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
            <div className="text-xs text-muted-foreground">Kyoto, Japan</div>
          </div>
        )}
      </div>
    </div>
  );
}
