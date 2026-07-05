import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DollarSign, Truck, PlusCircle, MinusCircle } from "lucide-react";
import type { QuoteState } from "@/types/quote";

import { calculateQuote } from "@/lib/pricing";

export function Step4Summary({
  state,
  updateState
}: {
  state: QuoteState;
  updateState: (updates: Partial<QuoteState>) => void;
}) {
  const breakdown = calculateQuote(state);

  return (
    <div className="flex flex-col gap-4 lg:gap-6 lg:flex-row lg:h-full lg:overflow-hidden">

      {/* ── Left Column: Table + Total ── */}
      <div className="flex flex-col gap-4 lg:flex-1 lg:min-h-0 lg:overflow-hidden">

        {/* Services table */}
        <Card className="shadow-sm flex flex-col lg:flex-1 lg:min-h-0 lg:overflow-hidden">
          <CardHeader className="pb-2 shrink-0">
            <CardTitle className="text-base sm:text-lg">Desglose de Servicios</CardTitle>
          </CardHeader>
          <CardContent className="p-0 overflow-x-auto lg:overflow-y-auto lg:flex-1">
            {breakdown.detailedServices.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="pl-4 sm:pl-6">Servicio</TableHead>
                    <TableHead className="hidden sm:table-cell">Detalle</TableHead>
                    <TableHead className="text-right pr-4 sm:pr-6">Precio</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {breakdown.detailedServices.map((service, index) => (
                    <TableRow key={index}>
                      <TableCell className="pl-4 sm:pl-6 font-medium text-sm">
                        {service.name}
                        <span className="block sm:hidden text-xs text-muted-foreground font-normal mt-0.5">
                          {service.detail}
                        </span>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell text-muted-foreground text-sm">{service.detail}</TableCell>
                      <TableCell className="text-right pr-4 sm:pr-6 font-semibold text-sm whitespace-nowrap">
                        ${service.totalPrice.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-muted/50">
                    <TableCell className="pl-4 sm:pl-6 font-bold text-sm">Subtotal</TableCell>
                    <TableCell className="hidden sm:table-cell"></TableCell>
                    <TableCell className="text-right pr-4 sm:pr-6 font-bold text-sm whitespace-nowrap">
                      ${breakdown.subtotal.toLocaleString()}
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-8 text-muted-foreground text-sm">
                No hay servicios seleccionados.
              </div>
            )}
          </CardContent>
        </Card>

        {/* Total Banner */}
        <div className="flex flex-row justify-between items-center bg-primary text-primary-foreground p-4 sm:p-5 rounded-xl shadow-xl shrink-0">
          <div className="flex items-center gap-2 sm:gap-3">
            <DollarSign className="w-6 h-6 sm:w-8 sm:h-8 shrink-0" />
            <div>
              <h3 className="text-base sm:text-xl lg:text-2xl font-bold leading-tight">Total Estimado</h3>
              <p className="text-primary-foreground/80 text-[10px] sm:text-xs">
                {state.discount > 0 && `(Descuento: $${state.discount.toLocaleString()})`}
              </p>
            </div>
          </div>
          <div className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tighter whitespace-nowrap">
            ${breakdown.total.toLocaleString()}
          </div>
        </div>
      </div>

      {/* ── Right Column: Summary + Adjustments ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 lg:w-72 xl:w-80 lg:overflow-y-auto shrink-0">

        {/* Event Summary */}
        <Card className="shadow-sm">
          <CardHeader className="pb-2 pt-3 sm:pt-4 px-4">
            <CardTitle className="text-sm sm:text-base">Resumen del Evento</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-x-2 gap-y-3 text-sm px-4 pb-3 sm:pb-4">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase text-muted-foreground font-semibold">Tipo</span>
              <Badge variant="secondary" className="w-fit capitalize mt-1 text-xs">{state.eventType || '-'}</Badge>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase text-muted-foreground font-semibold">Fecha</span>
              <span className="font-medium mt-1 text-xs sm:text-sm">{state.eventDate || '-'}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase text-muted-foreground font-semibold">Invitados</span>
              <span className="font-medium mt-1 text-xs sm:text-sm">{state.guests} pax</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] uppercase text-muted-foreground font-semibold">Duración</span>
              <span className="font-medium mt-1 text-xs sm:text-sm">{state.duration} horas</span>
            </div>
          </CardContent>
        </Card>

        {/* Adjustments */}
        <Card className="shadow-sm">
          <CardHeader className="pb-2 pt-3 sm:pt-4 px-4">
            <CardTitle className="text-sm sm:text-base">Ajustes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 px-4 pb-3 sm:pb-4">
            <div className="space-y-1">
              <Label htmlFor="discount" className="text-xs flex items-center gap-2"><MinusCircle className="w-3.5 h-3.5 text-red-500"/> Descuento</Label>
              <div className="relative h-9">
                <span className="absolute left-2.5 top-2 text-muted-foreground text-sm">$</span>
                <Input id="discount" type="number" className="pl-6 h-9" value={state.discount || ''} onChange={e => updateState({ discount: Number(e.target.value) })} placeholder="0" />
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="travel" className="text-xs flex items-center gap-2"><Truck className="w-3.5 h-3.5 text-blue-500"/> Viáticos</Label>
              <div className="relative h-9">
                <span className="absolute left-2.5 top-2 text-muted-foreground text-sm">$</span>
                <Input id="travel" type="number" className="pl-6 h-9" value={state.travelExpenses || ''} onChange={e => updateState({ travelExpenses: Number(e.target.value) })} placeholder="0" />
              </div>
            </div>
            <div className="space-y-1">
              <Label htmlFor="extras" className="text-xs flex items-center gap-2"><PlusCircle className="w-3.5 h-3.5 text-green-500"/> Extras</Label>
              <div className="relative h-9">
                <span className="absolute left-2.5 top-2 text-muted-foreground text-sm">$</span>
                <Input id="extras" type="number" className="pl-6 h-9" value={state.extras || ''} onChange={e => updateState({ extras: Number(e.target.value) })} placeholder="0" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
