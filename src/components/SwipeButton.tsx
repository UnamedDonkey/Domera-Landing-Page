import { useState, useRef } from "react";
import { Phone, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SwipeButtonProps {
  onSwipeComplete: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

const SwipeButton = ({ onSwipeComplete, disabled, isLoading }: SwipeButtonProps) => {
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);

  const handleSize = 56;
  const padding = 4;

  const getMaxDrag = () => {
    if (!containerRef.current) return 200;
    return containerRef.current.offsetWidth - handleSize - padding * 2;
  };

  const handleStart = (clientX: number) => {
    if (disabled || isComplete || isLoading) return;
    setIsDragging(true);
  };

  const handleMove = (clientX: number) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left - handleSize / 2 - padding;
    const maxDrag = getMaxDrag();
    const clampedX = Math.max(0, Math.min(x, maxDrag));
    setDragX(clampedX);
  };

  const handleEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    
    const maxDrag = getMaxDrag();
    if (dragX >= maxDrag * 0.85) {
      setIsComplete(true);
      setDragX(maxDrag);
      onSwipeComplete();
      // Reset after animation
      setTimeout(() => {
        setIsComplete(false);
        setDragX(0);
      }, 2000);
    } else {
      setDragX(0);
    }
  };

  const progress = dragX / getMaxDrag();

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative h-16 rounded-full bg-gradient-to-r from-primary to-accent overflow-hidden select-none",
        disabled && "opacity-50 cursor-not-allowed",
        isLoading && "opacity-70"
      )}
      onMouseMove={(e) => handleMove(e.clientX)}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      onTouchEnd={handleEnd}
    >
      {/* Background text */}
      <div 
        className="absolute inset-0 flex items-center justify-center text-primary-foreground font-medium transition-opacity duration-200"
        style={{ opacity: isComplete ? 0 : 1 - progress * 0.5 }}
      >
        <span className="flex items-center gap-2">
          {isLoading ? "Submitting..." : isComplete ? "Calling You..." : "Swipe to Request Call"}
          {!isLoading && !isComplete && <ArrowRight className="w-5 h-5 animate-pulse" />}
        </span>
      </div>

      {/* Success text */}
      <div 
        className="absolute inset-0 flex items-center justify-center text-primary-foreground font-medium transition-opacity duration-300"
        style={{ opacity: isComplete ? 1 : 0 }}
      >
        <span className="flex items-center gap-2">
          <Phone className="w-5 h-5" />
          Calling You...
        </span>
      </div>

      {/* Draggable handle */}
      <div
        ref={handleRef}
        className={cn(
          "absolute top-1 left-1 w-14 h-14 rounded-full bg-background flex items-center justify-center cursor-grab shadow-lg transition-transform",
          isDragging && "cursor-grabbing scale-105",
          isComplete && "bg-green-500",
          (disabled || isLoading) && "cursor-not-allowed"
        )}
        style={{ 
          transform: `translateX(${dragX}px)`,
          transition: isDragging ? "none" : "transform 0.3s ease-out, background-color 0.3s"
        }}
        onMouseDown={(e) => {
          e.preventDefault();
          handleStart(e.clientX);
        }}
        onTouchStart={(e) => handleStart(e.touches[0].clientX)}
      >
        <Phone className={cn(
          "w-6 h-6 transition-colors",
          isComplete ? "text-white" : "text-primary"
        )} />
      </div>

      {/* Progress overlay */}
      <div 
        className="absolute inset-0 bg-background/10 rounded-full pointer-events-none"
        style={{ 
          clipPath: `inset(0 ${100 - progress * 100}% 0 0)`,
          transition: isDragging ? "none" : "clip-path 0.3s ease-out"
        }}
      />
    </div>
  );
};

export default SwipeButton;
