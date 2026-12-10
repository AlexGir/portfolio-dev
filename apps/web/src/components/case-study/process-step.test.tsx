import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ProcessStep } from './process-step';
import type { ProcessStep as ProcessStepData } from '@/content/case-studies';

const step: ProcessStepData = {
  index: '01',
  title: 'Le premier réflexe était le mauvais',
  body: ['Un premier paragraphe.', 'Un second paragraphe.'],
};

describe('<ProcessStep />', () => {
  it('renders the index, title and every body paragraph', () => {
    render(
      <ol>
        <ProcessStep step={step} />
      </ol>,
    );
    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: step.title })).toBeInTheDocument();
    for (const paragraph of step.body) {
      expect(screen.getByText(paragraph)).toBeInTheDocument();
    }
  });

  it('renders the decision table when the step has one', () => {
    render(
      <ol>
        <ProcessStep
          step={{
            ...step,
            table: {
              headers: ['Option', 'Atout', 'Pourquoi je ne l’ai pas prise'],
              rows: [['Une option', 'Son atout', 'Sa raison']],
            },
          }}
        />
      </ol>,
    );
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByText('Une option')).toBeInTheDocument();
  });

  it('renders nothing but the prose when there is no table', () => {
    const { container } = render(
      <ol>
        <ProcessStep step={step} />
      </ol>,
    );
    expect(container.querySelector('table')).toBeNull();
  });
});
