import React, { useRef } from 'react';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Users, Clock, CalendarDays, Watch, User } from "lucide-react";
import type { QuoteState } from "@/types/quote";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Step2EventInfo({
  state,
  updateState
}: {
  state: QuoteState;
  updateState: (updates: Partial<QuoteState>) => void;
}) {
  const dateInputRef = useRef<HTMLInputElement>(null);
  const timeInputRef = useRef<HTMLInputElement>(null);
  const durationInputRef = useRef<HTMLInputElement>(null);
  const guestsInputRef = useRef<HTMLInputElement>(null);
  const clientNameInputRef = useRef<HTMLInputElement>(null);

  const focusInput = (ref: React.RefObject<HTMLInputElement | null>) => {
    ref.current?.showPicker ? ref.current.showPicker() : ref.current?.focus();
  };

  return (
    <Card className="border-primary/20 shadow-sm">
      <CardHeader className="p-4 pb-3 border-b bg-muted/10">
        <CardTitle className="text-lg flex items-center gap-2">
          Detalles del Evento
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-5">
        
        {/* Fila 1: Nombre */}
        <div className="space-y-2">
          <Label className="text-sm font-medium flex items-center gap-2" onClick={() => clientNameInputRef.current?.focus()}>
            <User size={16} className="text-primary" /> Nombre(s) de Novio(s) o Festejado(s)
          </Label>
          <Input
            ref={clientNameInputRef}
            type="text"
            placeholder="Ej. Juan y María / Roberto"
            value={state.clientName}
            onChange={(e) => updateState({ clientName: e.target.value })}
            className="h-10 transition-colors focus-visible:ring-primary"
          />
        </div>

        {/* Fila 2: Fecha, Hora, Duración, Invitados */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-2 cursor-pointer" onClick={() => focusInput(dateInputRef)}>
              <CalendarDays size={16} className="text-primary" /> Fecha
            </Label>
            <Input
              ref={dateInputRef}
              type="date"
              className="cursor-pointer h-10 transition-colors focus-visible:ring-primary"
              value={state.eventDate}
              onChange={(e) => updateState({ eventDate: e.target.value })}
            />
          </div>
          
          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-2 cursor-pointer" onClick={() => focusInput(timeInputRef)}>
              <Watch size={16} className="text-primary" /> Hora de Inicio
            </Label>
            <Input
              ref={timeInputRef}
              type="time"
              step="300"
              className="cursor-pointer h-10 transition-colors focus-visible:ring-primary"
              value={state.eventTime}
              onChange={(e) => updateState({ eventTime: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-2" onClick={() => durationInputRef.current?.focus()}>
              <Clock size={16} className="text-primary" /> Duración (h)
            </Label>
            <Input
              ref={durationInputRef}
              type="number"
              min={1}
              max={24}
              className="h-10 transition-colors focus-visible:ring-primary"
              value={state.duration === '' ? '' : state.duration}
              onChange={(e) => updateState({ duration: e.target.value === '' ? '' : Number(e.target.value) })}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium flex items-center gap-2" onClick={() => guestsInputRef.current?.focus()}>
              <Users size={16} className="text-primary" /> Invitados
            </Label>
            <Input
              ref={guestsInputRef}
              type="number"
              min={10}
              step={10}
              className="h-10 transition-colors focus-visible:ring-primary"
              value={state.guests === '' ? '' : state.guests}
              onChange={(e) => updateState({ guests: e.target.value === '' ? '' : Number(e.target.value) })}
            />
          </div>

        </div>
      </CardContent>
    </Card>
  );
}
