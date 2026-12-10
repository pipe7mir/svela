'use client';

import { CalendarCheck2, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

import { Button, Heading, Island, Pill, Text } from '@/components/ui';
import { MOTION_EASING } from '@/config';

import type { ReactElement } from 'react';

export interface BookingConfirmationProps {
  name: string;
  slotLabel?: string | undefined;
  onNewBooking: () => void;
}

export function BookingConfirmation({
  name,
  slotLabel,
  onNewBooking,
}: BookingConfirmationProps): ReactElement {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, ease: MOTION_EASING.smooth }}
    >
      <Island size="md" tone="tint-oliva" className="flex flex-col items-center gap-4 rounded-[32px] text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blob-oliva/50 text-oliva-text">
          <CheckCircle2 size={24} strokeWidth={1.5} />
        </span>
        <Heading as="h2" size="card">¡Tu solicitud de reserva fue recibida!</Heading>
        <Text size="sm" tone="ink" className="max-w-md">
          Gracias, <strong>{name}</strong>. Sandra se pondrá en contacto contigo muy pronto para confirmar tu espacio con total confidencialidad.
        </Text>
        {slotLabel ? (
          <Pill tone="glass">
            <CalendarCheck2 size={14} strokeWidth={1.5} />
            {slotLabel}
          </Pill>
        ) : null}
        <div className="mt-2 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="primary">Volver al inicio</Button>
          <Button variant="glass" onClick={onNewBooking}>Agendar otra consulta</Button>
        </div>
      </Island>
    </motion.div>
  );
}
