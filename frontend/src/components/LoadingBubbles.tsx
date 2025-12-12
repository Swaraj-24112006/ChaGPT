"use client"

export default function LoadingBubbles() {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-secondary/50 w-fit">
      <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.3s]" />
      <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.15s]" />
      <div className="w-2 h-2 rounded-full bg-purple-400 animate-bounce" />
    </div>
  );
}
