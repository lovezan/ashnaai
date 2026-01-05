/**
 * Mobile Sidebar Trigger Component
 * Floating action button to open the mobile sidebar menu
 * Only visible on mobile/tablet screens
 */
import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

interface MobileSidebarTriggerProps {
  onClick: () => void;
}

export function MobileSidebarTrigger({ onClick }: MobileSidebarTriggerProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "fixed bottom-6 left-6 z-50 lg:hidden",
        "flex items-center justify-center w-14 h-14 rounded-2xl",
        "bg-primary text-primary-foreground shadow-glow",
        "transition-all duration-200 hover:scale-105 active:scale-95"
      )}
    >
      <Sparkles className="w-6 h-6" />
    </button>
  );
}
