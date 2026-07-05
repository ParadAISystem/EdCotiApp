import React from 'react';
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";
import type { QuoteState } from "@/types/quote";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertCircle, CheckCircle, Music, Mic2, Star, Zap, Droplet, Palette } from "lucide-react";

export function Step3Services({
  state,
  updateState
}: {
  state: QuoteState;
  updateState: (updates: Partial<QuoteState>) => void;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-4">
      
      {/* DJ Service */}
      {/* DJ Service */}
      <Card 
        className={cn("cursor-pointer transition-all hover:bg-muted/50", state.hasDj ? "border-primary bg-primary/5" : "")}
        onClick={() => updateState({ hasDj: !state.hasDj })}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-xl font-bold flex items-center gap-2">
            <Music className="w-5 h-5" /> DJ Profesional
          </CardTitle>
          <Checkbox checked={state.hasDj} onCheckedChange={(checked) => updateState({ hasDj: !!checked })} />
        </CardHeader>
        <CardContent>
          {state.hasDj && (
            <div onClick={(e) => e.stopPropagation()}>
              <RadioGroup
                value={state.djType}
                onValueChange={(val) => updateState({ djType: val as 'fixed' | 'hourly' })}
                className="mt-4 space-y-2 pl-2 border-l-2 border-primary/20"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="fixed" id="dj-fixed" />
                  <Label htmlFor="dj-fixed">Tarifa Fija ($12,000)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="hourly" id="dj-hourly" />
                  <Label htmlFor="dj-hourly">Por Hora ($1,000/hr × {state.duration}h = ${1000 * (Number(state.duration) || 0)})</Label>
                </div>
              </RadioGroup>
            </div>
          )}
          {!state.hasDj && <CardDescription>Incluye repertorio personalizado y cita previa.</CardDescription>}
        </CardContent>
      </Card>

      {/* Audio Service */}
      {/* Audio Service */}
      <Card 
        className={cn("cursor-pointer transition-all hover:bg-muted/50", state.hasAudio ? "border-primary bg-primary/5" : "")}
        onClick={() => updateState({ hasAudio: !state.hasAudio })}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Mic2 className="w-5 h-5"/> Sonido
            </CardTitle>
            <Checkbox checked={state.hasAudio} onCheckedChange={(c) => updateState({ hasAudio: !!c })} />
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                Sistema calculado automáticamente según invitados ({state.guests}).
                <br/>
                {Number(state.guests) <= 70 ? "2 Bocinas HK 115 FA" : 
                 Number(state.guests) <= 150 ? "2 Bocinas HK + 2 Bajos 18\"" :
                 Number(state.guests) <= 250 ? "Line Array + Bajos Dobles" : "Equipo Masivo"}
            </p>
        </CardContent>
      </Card>

      {/* Lighting Service */}
      {/* Lighting Service */}
      <Card 
        className={cn("cursor-pointer transition-all hover:bg-muted/50", state.hasLighting ? "border-primary bg-primary/5" : "")}
        onClick={() => updateState({ hasLighting: !state.hasLighting })}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Zap className="w-5 h-5"/> Iluminación
            </CardTitle>
            <Checkbox checked={state.hasLighting} onCheckedChange={(c) => updateState({ hasLighting: !!c })} />
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                Calculado según invitados. Incluye robóticas y pares LED.
            </p>
        </CardContent>
      </Card>

      {/* Sparklers */}
      {/* Sparklers */}
      <Card 
        className={cn("cursor-pointer transition-all hover:bg-muted/50", state.sparklersFrom > 0 ? "border-primary bg-primary/5" : "")}
        onClick={() => updateState({ sparklersFrom: state.sparklersFrom > 0 ? 0 : 2 })}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-xl font-bold flex items-center gap-2">
                <Star className="w-5 h-5"/> Chisperos
            </CardTitle>
            <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                <p className="text-sm font-medium">Cantidad:</p>
                <Input 
                    type="number" 
                    min="0" 
                    className="w-20 h-8"
                    value={state.sparklersFrom} 
                    onChange={(e) => updateState({ sparklersFrom: parseInt(e.target.value) || 0 })}
                />
            </div>
        </CardHeader>
        <CardContent>
            <p className="text-sm text-muted-foreground">
                $350 por unidad. Fuego frío seguro para interiores.
            </p>
        </CardContent>
      </Card>

      {/* Other Services */}
      <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 mt-2">
        {[
            { id: 'hasDanceFloor', label: 'Pista de Baile', icon: CheckCircle },
            { id: 'hasGenerator', label: 'Planta de Luz', icon: Zap },
            { id: 'hasPaperRain', label: 'Lluvia de Papeles', icon: Droplet },
            { id: 'hasDrinksBar', label: 'Barra de Bebidas', icon: Palette },
            { id: 'hasBack', label: 'Back Pintado a Mano', icon: Palette },
            { id: 'hasDjBooth', label: 'Cabina de DJ', icon: Music },
        ].map((service) => (
            <div key={service.id} className={cn(
                "flex items-center space-x-3 p-4 border rounded-lg transition-colors hover:bg-muted/50 cursor-pointer",
                (state as any)[service.id] ? "border-primary bg-primary/5" : "border-input"
            )}
            onClick={() => updateState({ [service.id]: !(state as any)[service.id] })}
            >
                <Checkbox 
                    checked={(state as any)[service.id]} 
                    onCheckedChange={(c) => updateState({ [service.id]: !!c })} 
                    id={service.id}
                    className="pointer-events-none" // let the container handle click
                />
                <Label htmlFor={service.id} className="cursor-pointer text-base font-medium flex items-center gap-2">
                    <service.icon className="w-4 h-4" /> {service.label}
                </Label>
            </div>
        ))}
      </div>

    </div>
  );
}
