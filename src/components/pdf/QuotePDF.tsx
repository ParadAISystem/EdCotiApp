import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image, Font } from '@react-pdf/renderer';
import type { QuoteState } from '@/types/quote';
import type { CostBreakdown } from '@/lib/pricing';

// Register a standard font (optional, using default Helvetica for now to avoid loading issues)
// Font.register({ family: 'Roboto', src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf' });

const styles = StyleSheet.create({
  page: {
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    padding: 40,
    fontFamily: 'Helvetica',
  },
  header: {
    marginBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#111',
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 10,
    color: '#666',
    marginTop: 4,
  },
  section: {
    margin: 10,
    padding: 10,
  },
  eventInfoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 4,
  },
  infoItem: {
    width: '50%',
    marginBottom: 8,
  },
  infoItemFull: {
    width: '100%',
    marginBottom: 12,
  },
  label: {
    fontSize: 8,
    color: '#666',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  value: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  table: {
    display: 'flex',
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRightWidth: 0,
    borderBottomWidth: 0,
    marginTop: 20,
  },
  tableRow: {
    margin: 'auto',
    flexDirection: 'row',
  },
  tableCol: {
    width: '45%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderColor: '#e5e7eb',
  },
  tableColPrice: {
    width: '20%',
    borderStyle: 'solid',
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopWidth: 0,
    borderColor: '#e5e7eb',
    textAlign: 'right',
  },
  tableCellHeader: {
    margin: 8,
    fontSize: 9,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    color: '#333',
  },
  tableCell: {
    margin: 8,
    fontSize: 9,
    color: '#444',
  },
  summarySection: {
    marginTop: 20,
    alignItems: 'flex-end',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 250,
    marginBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 2,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 250,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 2,
    borderTopColor: '#000',
  },
  summaryLabel: {
    fontSize: 9,
  },
  summaryValue: {
    fontSize: 9,
    fontWeight: 'bold',
  },
  totalLabel: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#000',
  },
  footer: {
    position: 'absolute',
    bottom: 30,
    left: 40,
    right: 40,
    fontSize: 8,
    textAlign: 'center',
    color: '#999',
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
  },
});

const themeColors: Record<string, string> = {
  boda: '#c0a062', // Gold-ish
  xv: '#d63384',   // Pink
  bautizo: '#0dcaf0', // Cyan/Blue
  cumple: '#ffc107', // Yellow/Orange
};

interface QuotePDFProps {
  state: QuoteState;
  breakdown: CostBreakdown;
}

export function QuotePDF({ state, breakdown }: QuotePDFProps) {
  const themeColor = themeColors[state.eventType || 'cumple'] || '#000';
  
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={{...styles.header, borderBottomColor: themeColor}}>
          <View>
            <Text style={{...styles.title, color: themeColor}}>Cotización</Text>
            <Text style={styles.subtitle}>Detalle de servicios para tu evento</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.value}>Fecha: {new Date().toLocaleDateString()}</Text>
            <Text style={styles.label}>ID: {Math.random().toString(36).substr(2, 6).toUpperCase()}</Text>
          </View>
        </View>

        {/* Event Info */}
        <View style={{...styles.eventInfoGrid, borderLeftWidth: 4, borderLeftColor: themeColor}}>
          {state.clientName && (
             <View style={styles.infoItemFull}>
              <Text style={styles.label}>Cliente / Festejado(s)</Text>
              <Text style={{...styles.value, fontSize: 12}}>{state.clientName}</Text>
            </View>
          )}
          <View style={styles.infoItem}>
            <Text style={styles.label}>Tipo de Evento</Text>
            <Text style={{...styles.value, textTransform: 'capitalize'}}>{state.eventType}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.label}>Fecha del Evento</Text>
            <Text style={styles.value}>{state.eventDate}</Text>
          </View>
          <View style={styles.infoItem}>
            <Text style={styles.label}>Invitados</Text>
            <Text style={styles.value}>{state.guests} pax</Text>
          </View>
           <View style={styles.infoItem}>
            <Text style={styles.label}>Duración</Text>
            <Text style={styles.value}>{state.duration} horas ({state.eventTime})</Text>
          </View>
        </View>

        {/* Services Table */}
        <View style={styles.table}>
          <View style={{...styles.tableRow, backgroundColor: '#f3f4f6'}}>
            <View style={{...styles.tableCol, width: '40%'}}>
              <Text style={styles.tableCellHeader}>Servicio</Text>
            </View>
            <View style={{...styles.tableCol, width: '40%'}}>
              <Text style={styles.tableCellHeader}>Detalle</Text>
            </View>
            <View style={{...styles.tableColPrice, width: '20%'}}>
              <Text style={styles.tableCellHeader}>Precio</Text>
            </View>
          </View>
          
          {breakdown.detailedServices.map((service, index) => (
             <View style={styles.tableRow} key={index}>
              <View style={{...styles.tableCol, width: '40%'}}>
                <Text style={styles.tableCell}>{service.name}</Text>
              </View>
              <View style={{...styles.tableCol, width: '40%'}}>
                <Text style={styles.tableCell}>{service.detail}</Text>
              </View>
              <View style={{...styles.tableColPrice, width: '20%'}}>
                <Text style={styles.tableCell}>${service.totalPrice.toLocaleString()}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Totals Section */}
        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
             <Text style={styles.summaryLabel}>Subtotal:</Text>
             <Text style={styles.summaryValue}>${breakdown.subtotal.toLocaleString()}</Text>
          </View>
          {state.discount > 0 && (
            <View style={styles.summaryRow}>
              <Text style={{...styles.summaryLabel, color: 'red'}}>Descuento:</Text>
              <Text style={{...styles.summaryValue, color: 'red'}}>- ${state.discount.toLocaleString()}</Text>
            </View>
          )}
          {state.travelExpenses > 0 && (
             <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Viáticos:</Text>
              <Text style={styles.summaryValue}>+ ${state.travelExpenses.toLocaleString()}</Text>
            </View>
          )}
          {state.extras > 0 && (
             <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Extras:</Text>
              <Text style={styles.summaryValue}>+ ${state.extras.toLocaleString()}</Text>
            </View>
          )}
          
          <View style={styles.totalRow}>
             <Text style={styles.totalLabel}>TOTAL FINAL:</Text>
             <Text style={{...styles.totalValue, color: themeColor}}>${breakdown.total.toLocaleString()}</Text>
          </View>
        </View>

        {/* Footer */}
        <Text style={styles.footer}>
          Gracias por confiar en nosotros. Este presupuesto tiene una validez de 15 días.
          {'\n'}Cualquier duda, contáctanos.
        </Text>
      </Page>
    </Document>
  );
}
