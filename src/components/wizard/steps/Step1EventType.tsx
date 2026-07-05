import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { PartyPopper, Cake, Baby, Heart } from "lucide-react";
import type { QuoteState } from "@/types/quote";

export function Step1EventType({
  state,
  updateState
}: {
  state: QuoteState;
  updateState: (updates: Partial<QuoteState>) => void;
}) {
  const options = [
    { id: 'boda', label: 'Boda', icon: Heart, description: 'Celebración matrimonial única' },
    { id: 'bautizo', label: 'Bautizo', icon: Baby, description: 'Ceremonia religiosa y fiesta' },
    { id: 'xv', label: 'XV Años', icon: PartyPopper, description: 'Fiesta tradicional de quinceañera' },
    { id: 'cumple', label: 'Cumpleaños', icon: Cake, description: 'Festejo de aniversario personal' },
  ] as const;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
      {options.map((option) => (
        <Card
          key={option.id}
          className={cn(
            "cursor-pointer hover:border-primary transition-all duration-300 flex flex-col items-center justify-center p-6 text-center shadow-sm hover:shadow-lg",
            state.eventType === option.id ? "border-primary bg-primary/5 ring-2 ring-primary" : "border-muted"
          )}
          onClick={() => updateState({ eventType: option.id })}
        >
          <option.icon size={48} className={cn(
            "mb-4 transition-colors",
            state.eventType === option.id ? "text-primary" : "text-muted-foreground"
          )} />
          <h3 className="text-xl font-bold">{option.label}</h3>
          <p className="text-sm text-muted-foreground mt-2">{option.description}</p>
        </Card>
      ))}
    </div>
  );
}
