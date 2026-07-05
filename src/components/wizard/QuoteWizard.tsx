import React, { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Step1EventType } from './steps/Step1EventType';
import { Step2EventInfo } from './steps/Step2EventInfo';
import { Step3Services } from './steps/Step3Services';
import { Step4Summary } from './steps/Step4Summary';
import { INITIAL_STATE, type QuoteState } from '@/types/quote';

import { PDFDownloadLink } from '@react-pdf/renderer';
import { QuotePDF } from '@/components/pdf/QuotePDF';
import { calculateQuote } from '@/lib/pricing';

export default function QuoteWizard() {
  const [state, setState] = useState<QuoteState>(INITIAL_STATE);

  const updateState = (updates: Partial<QuoteState>) => {
    setState(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    setState(prev => ({ ...prev, step: Math.min(prev.step + 1, 4) }));
  };

  const prevStep = () => {
    setState(prev => ({ ...prev, step: Math.max(prev.step - 1, 1) }));
  };

  const currentStepComponent = () => {
    switch (state.step) {
      case 1:
        return <Step1EventType state={state} updateState={updateState} />;
      case 2:
        return <Step2EventInfo state={state} updateState={updateState} />;
      case 3:
        return <Step3Services state={state} updateState={updateState} />;
      case 4:
        return <Step4Summary state={state} updateState={updateState} />;
      default:
        return <div>Error: Invalid Step</div>;
    }
  };

  // Generate dynamic filename
  const fileName = `Cotizacion-${state.eventType ? state.eventType.charAt(0).toUpperCase() + state.eventType.slice(1) : 'Evento'}-${state.eventDate || new Date().toISOString().split('T')[0]}.pdf`;

  return (
    <div className="min-h-screen sm:h-screen w-full flex items-center justify-center bg-background sm:p-4 p-0">
      <Card className="w-full sm:max-w-[95vw] lg:max-w-7xl h-screen sm:h-[90vh] sm:rounded-xl rounded-none shadow-2xl sm:border-2 border-0 flex flex-col">
        <CardHeader className="shrink-0 p-4 sm:p-6">
          <CardTitle className="text-2xl sm:text-3xl font-bold text-center">
            Cotizador de Eventos
          </CardTitle>
          <div className="flex justify-center sm:translate-y-2 mt-4 sm:mt-0">
            <div className="flex space-x-2">
              {[1, 2, 3, 4].map((step) => (
                <div
                  key={step}
                  className={`h-1.5 sm:h-2 w-10 sm:w-16 rounded-full transition-colors duration-300 ${
                    step <= state.step ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-y-auto p-4 sm:p-6">
          {currentStepComponent()}
        </CardContent>
        <CardFooter className="flex flex-col-reverse sm:flex-row gap-4 sm:gap-0 sm:justify-between border-t p-4 sm:p-6 shrink-0">
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={prevStep}
            disabled={state.step === 1}
          >
            Atrás
          </Button>
          
          {state.step < 4 ? (
            <Button className="w-full sm:w-auto" onClick={nextStep} disabled={state.step === 1 && !state.eventType}>
              Siguiente
            </Button>
          ) : (
            <PDFDownloadLink
              document={<QuotePDF state={state} breakdown={calculateQuote(state)} />}
              fileName={fileName}
              className="w-full sm:w-auto"
            >
              {({ blob, url, loading, error }) => (
                <Button 
                  className="bg-green-600 hover:bg-green-700 w-full md:w-auto"
                  disabled={loading}
                >
                  {loading ? 'Generando PDF...' : 'Descargar PDF'}
                </Button>
              )}
            </PDFDownloadLink>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
