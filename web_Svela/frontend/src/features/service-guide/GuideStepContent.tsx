'use client';

import { formatCopPrice } from '@/lib/format';
import { serviceIcon } from '@/lib/service-icons';

import { GuideOptionCard } from './GuideOptionCard';
import { modalityOptions, TIME_OPTIONS } from './guide.config';

import type { GuideOption } from './guide.config';
import type { GuideState } from './useServiceGuide';
import type { Service } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface GuideStepContentProps {
  state: GuideState;
  services: Service[];
  city: string;
  onService: (s: Service) => void;
  onModality: (o: GuideOption) => void;
  onTime: (o: GuideOption) => void;
}

const GRID = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4';

export function GuideStepContent(props: GuideStepContentProps): ReactElement {
  const { state, services, city, onService, onModality, onTime } = props;

  if (state.step === 0) {
    return (
      <div className={GRID}>
        {services.slice(0, 4).map((service, i) => (
          <GuideOptionCard
            key={service.id}
            index={i}
            icon={serviceIcon(service.slug)}
            title={service.title}
            hint={service.summary}
            selected={state.service?.id === service.id}
            onSelect={() => onService(service)}
            footer={<span className="mt-auto pt-2 text-sm font-medium text-ink">Desde {formatCopPrice(service.price.amount)}</span>}
          />
        ))}
      </div>
    );
  }

  const options = state.step === 1 ? modalityOptions(city) : TIME_OPTIONS;
  const current = state.step === 1 ? state.modality : state.time;
  const pick = state.step === 1 ? onModality : onTime;

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {options.map((option, i) => (
        <GuideOptionCard
          key={option.id}
          index={i}
          title={option.label}
          hint={option.hint}
          selected={current?.id === option.id}
          onSelect={() => pick(option)}
        />
      ))}
    </div>
  );
}
