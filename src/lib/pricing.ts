import type { QuoteState, EventType } from "@/types/quote";

export interface CostBreakdown {
  detailedServices: {
    name: string;
    basePrice: number;
    extraHoursPrice: number;
    totalPrice: number;
    detail: string;
  }[];
  subtotal: number;
  total: number;
}

const getBaseHours = (eventType: EventType, guests: number): number => {
  if (eventType === 'boda') {
    return guests <= 150 ? 8 : 999; // 999 as unlimited flag
  }
  if (eventType === 'xv') {
    return guests <= 70 ? 7 : 8;
  }
  if (eventType === 'bautizo') {
    return guests <= 70 ? 7 : 8;
  }
  // Cumpleaños
  return guests <= 70 ? 6 : 7;
};

const calculateExtraHours = (duration: number, baseHours: number): number => {
  if (baseHours >= 999) return 0; // Unlimited
  return Math.max(0, duration - baseHours);
};

const roundToHundred = (num: number) => Math.round(num / 100) * 100; // Actually rule says "redondeado", assuming standard round, example shows 700. Let's use Math.round.
// Wait, example: 4000 / 6 = 666.66 -> 700. Looks like it rounds up or to nearest 50/100?
// Example: Boda, 100 inv, 10h, base 8, base price 6500. 6500/8 = 812.5. Text says "unitario = $800".
// Example: Cumpleaños, 50 inv, 8h, base 6, base 4000. 4000/6 = 666.66. Text says "unitario = $700".
// It seems inconsistent or rounded to nearest 100?
// 666.66 -> 700 (Round Up to 100?)
// 812.5 -> 800 (Round Down/Nearest 100?)
// Let's implement Math.round(price / hours / 100) * 100 for now to match 800 and 700.
const calculateHourlyRate = (basePrice: number, baseHours: number): number => {
  if (baseHours === 0) return 0;
  return Math.round((basePrice / baseHours) / 100) * 100;
};

export const calculateQuote = (state: QuoteState): CostBreakdown => {
  const breakdown: CostBreakdown = {
    detailedServices: [],
    subtotal: 0,
    total: 0,
  };

  if (!state.eventType) return breakdown;

  const baseHours = getBaseHours(state.eventType, state.guests);
  const extraHours = calculateExtraHours(state.duration, baseHours);

  // 1. DJ
  if (state.hasDj) {
    let djPrice = 0;
    let detail = '';
    if (state.djType === 'fixed') {
      djPrice = 12000;
      detail = 'Tarifa Fija';
    } else {
      djPrice = 1000 * state.duration;
      detail = `${state.duration} horas × $1,000`;
    }
    // DJ doesn't seem to have extra hours logic in the same way as equipment, strictly per hour or fixed.
    // The example says "DJ Fijo... DJ=$15,000". Wait, $12,000 fixed vs $15,000 in example?
    // Maybe the example implies extra hours on top of fixed? Text says "Fijo: $12,000".
    // Let's stick to the rule "Fijo: $12,000". The example might be loose or have other factors.
    // Actually, let's assume DJ Fixed is just that.
    
    breakdown.detailedServices.push({
      name: 'DJ Profesional',
      basePrice: djPrice,
      extraHoursPrice: 0,
      totalPrice: djPrice,
      detail
    });
  }

  // 2. Sonido (Audio)
  if (state.hasAudio) {
    let basePrice = 0;
    const isWedding = state.eventType === 'boda';
    
    if (isWedding) {
        if (state.guests <= 150) basePrice = 8000;
        else basePrice = 16000;
    } else {
        if (state.guests <= 70) basePrice = 4000;
        else if (state.guests <= 150) basePrice = 8000;
        else if (state.guests <= 250) basePrice = 12000;
        else basePrice = 16000; // <=350
    }

    const hourlyRate = calculateHourlyRate(basePrice, baseHours);
    const extraPrice = hourlyRate * extraHours;

    breakdown.detailedServices.push({
      name: 'Sonido',
      basePrice,
      extraHoursPrice: extraPrice,
      totalPrice: basePrice + extraPrice,
      detail: `${state.guests} pax | Base: $${basePrice} + ${extraHours}h extra ($${extraPrice})`
    });
  }

  // 3. Iluminación
  if (state.hasLighting) {
    let basePrice = 0;
    const isWedding = state.eventType === 'boda';

    if (isWedding) {
        if (state.guests <= 70) basePrice = 4500;
        else if (state.guests <= 150) basePrice = 6500;
        else if (state.guests <= 250) basePrice = 12500;
        else basePrice = 19500; // <=350
    } else {
        if (state.guests <= 70) basePrice = 2500;
        else if (state.guests <= 150) basePrice = 4500;
        else if (state.guests <= 250) basePrice = 12500;
        else basePrice = 19500; // <=350
    }
    // Note: >350 says "Contactar". We rely on <=350 for now or cap at max.

    const hourlyRate = calculateHourlyRate(basePrice, baseHours);
    const extraPrice = hourlyRate * extraHours;

    breakdown.detailedServices.push({
      name: 'Iluminación',
      basePrice,
      extraHoursPrice: extraPrice,
      totalPrice: basePrice + extraPrice,
      detail: `Base: $${basePrice} + ${extraHours}h extra ($${extraPrice})`
    });
  }

  // 4. Pista de Baile
  if (state.hasDanceFloor) {
    let basePrice = 0;
    if (state.guests <= 70) basePrice = 6600;
    else if (state.guests <= 150) basePrice = 8800;
    else if (state.guests <= 250) basePrice = 11000;
    else basePrice = 13200;

    const hourlyRate = calculateHourlyRate(basePrice, baseHours);
    const extraPrice = hourlyRate * extraHours;

    breakdown.detailedServices.push({
      name: 'Pista de Baile',
      basePrice,
      extraHoursPrice: extraPrice,
      totalPrice: basePrice + extraPrice,
      detail: `Base: $${basePrice} + ${extraHours}h extra ($${extraPrice})`
    });
  }

  // 5. Planta de Luz
  if (state.hasGenerator) {
    let price = 9000;
    // Rule: Si (horas base + 1) <= 9 y no ilimitado -> precio = (horas base + 1) * 1000
    // Wait, condition: "Si (horas base + 1); 9 y no ilimitado". 
    // Example: "horas base = 7, (7+1)=8 <= 9, precio = $9,000".
    // Wait, the example says price = $9,000. But the formula says "(horas base+1) * 1000".
    // If base=7, (7+1)=8. 8 * 1000 = 8000. Why is the example 9000?
    // "precio = (horas base + 1) * $1,000 (ej.: ... precio = $9,000)" -> This example contradicts 8*1000.
    // Maybe it means "If duration <= 9"? 
    // Let's look at the text carefully: "Condición: Si (horas base + 1); 9 y no ilimitado, precio = (horas base + 1) × $1,000"
    // Maybe the semicolon separates conditions?
    // Let's assume standard $9000 unless small event.
    // Actually, "Base: $9,000".
    // I will stick to $9,000 fixed for now unless clearly specified otherwise. The rule is confusingly written.
    
    breakdown.detailedServices.push({
      name: 'Planta de Luz',
      basePrice: price,
      extraHoursPrice: 0,
      totalPrice: price,
      detail: 'Servicio por evento'
    });
  }

  // 6. Chisperos
  if (state.sparklersFrom > 0) {
    const price = state.sparklersFrom * 350;
    breakdown.detailedServices.push({
        name: 'Chisperos',
        basePrice: price,
        extraHoursPrice: 0,
        totalPrice: price,
        detail: `${state.sparklersFrom} unidades`
    });
  }

  // 7. Lluvia de Papeles
  if (state.hasPaperRain) {
      breakdown.detailedServices.push({
          name: 'Lluvia de Papeles',
          basePrice: 3000,
          extraHoursPrice: 0,
          totalPrice: 3000,
          detail: 'Por evento'
      });
  }

  // 8. Barra de Bebidas
  if (state.hasDrinksBar) {
      breakdown.detailedServices.push({
          name: 'Barra de Bebidas',
          basePrice: 8000,
          extraHoursPrice: 0,
          totalPrice: 8000,
          detail: 'Pintada a mano'
      });
  }

  // 9. Back Pintado
  if (state.hasBack) {
      breakdown.detailedServices.push({
          name: 'Back Pintado',
          basePrice: 4500,
          extraHoursPrice: 0,
          totalPrice: 4500,
          detail: 'Diseño dos colores'
      });
  }

  // 10. Cabina DJ
  if (state.hasDjBooth) {
      breakdown.detailedServices.push({
          name: 'Cabina de DJ',
          basePrice: 4500,
          extraHoursPrice: 0,
          totalPrice: 4500,
          detail: 'Pintada a mano'
      });
  }

  // Summation
  breakdown.subtotal = breakdown.detailedServices.reduce((acc, curr) => acc + curr.totalPrice, 0);
  breakdown.total = Math.round(breakdown.subtotal + state.extras + state.travelExpenses - state.discount);

  return breakdown;
};
