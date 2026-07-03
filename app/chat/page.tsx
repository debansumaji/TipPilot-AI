import { ImageUp, Mic, Send, Sparkles } from "lucide-react";
import { AppPage } from "@/components/app-page";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const conversations = ["Kyoto plan", "Bali beaches", "Budget review", "Packing list"];
const suggestions = ["Plan a 3 day food walk", "Find hotels near station", "Summarize my budget"];

export default function ChatPage() {
  return (
    <AppPage title="AI Chat Assistant" body="A modern assistant interface with conversation sidebar, markdown-like response cards, suggested prompts, upload, voice, and typing state.">
      <div className="grid min-h-[680px] gap-4 xl:grid-cols-[280px_1fr]">
        <GlassCard className="p-4">
          <Button className="w-full">
            <Sparkles className="h-4 w-4" />
            New chat
          </Button>
          <div className="mt-4 grid gap-2">
            {conversations.map((item) => (
              <button key={item} className="rounded-md px-3 py-2 text-left text-sm hover:bg-muted">
                {item}
              </button>
            ))}
          </div>
        </GlassCard>
        <GlassCard className="flex flex-col overflow-hidden">
          <div className="flex-1 space-y-4 p-4">
            <ChatBubble side="user" text="Create a balanced Kyoto itinerary under $1,600." />
            <ChatBubble side="ai" text="Absolutely. I suggest 5 days with early temple visits, market lunches, one rail day trip, and flexible evenings. Estimated spend: **$1,520**." />
            <div className="flex gap-2">
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:120ms]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:240ms]" />
            </div>
          </div>
          <div className="border-t border-border p-4">
            <div className="mb-3 flex flex-wrap gap-2">
              {suggestions.map((item) => (
                <Badge key={item} variant="outline">{item}</Badge>
              ))}
            </div>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" aria-label="Voice input"><Mic className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" aria-label="Upload image"><ImageUp className="h-4 w-4" /></Button>
              <Input placeholder="Ask TripPilot AI..." />
              <Button size="icon" aria-label="Send"><Send className="h-4 w-4" /></Button>
            </div>
          </div>
        </GlassCard>
      </div>
    </AppPage>
  );
}

function ChatBubble({ side, text }: { side: "user" | "ai"; text: string }) {
  return (
    <div className={side === "user" ? "ml-auto max-w-2xl rounded-lg bg-primary p-4 text-primary-foreground" : "max-w-2xl rounded-lg border border-border bg-background/70 p-4"}>
      <p className="text-sm leading-6">{text}</p>
    </div>
  );
}
