
'use client';
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

const nucleotideColors: { [key: string]: string } = {
  A: "text-green-400",
  C: "text-blue-400",
  G: "text-yellow-400",
  T: "text-red-400",
};

export function DnaViewer({ sequence, source }: { sequence: string, source: string }) {
  const coloredSequence = sequence.split("").map((nucleotide, index) => (
    <span key={index} className={cn("transition-colors duration-200 hover:bg-primary/20", nucleotideColors[nucleotide] || "text-foreground")}>
      {nucleotide}
    </span>
  ));

  return (
    <div>
        <ScrollArea className="h-28 w-full rounded-md border border-border/20 bg-secondary/30 p-3">
            <div className="font-mono text-sm whitespace-pre-wrap break-all leading-relaxed tracking-wider">
                {coloredSequence}
            </div>
        </ScrollArea>
        <p className="text-xs text-muted-foreground mt-2 text-right">Source: {source}</p>
    </div>
  );
}

