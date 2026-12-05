import React from 'react';
import type { AIVariant } from '../types/chat-api';

interface VariantCardProps {
  variant: AIVariant;
  isSelected: boolean;
  onSelect: (variant: AIVariant) => void;
  isFeatured?: boolean;
}

/**
 * Displays a selectable AI variant card.
 *
 * @param props - Component props
 * @param props.variant - Variant details to render
 * @param props.isSelected - Whether the card is currently selected
 * @param props.onSelect - Selection callback for the card
 * @param props.isFeatured - Whether the variant should show a featured badge
 * @returns Variant card element
 */
const VariantCard: React.FC<VariantCardProps> = (props): React.JSX.Element => {
  const { variant, isSelected, onSelect, isFeatured = false } = props;
  const temp = parseFloat(variant.temperature);

  return (
    <div
      className={`flex flex-col rounded-lg border p-4 transition hover:shadow-md ${
        isSelected
          ? 'border-brand bg-brand/5 ring-2 ring-brand/30'
          : 'border-border bg-surface hover:border-brand/50'
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold text-text">{variant.name}</h3>
        {isFeatured && (
          <span className="rounded-full bg-warning-100 px-2 py-0.5 text-xs font-medium text-warning-700">
            ⭐ Featured
          </span>
        )}
      </div>
      <p className="mb-3 line-clamp-2 flex-1 text-sm text-text-muted">{variant.description}</p>
      <div className="mb-3 flex flex-wrap gap-1.5">
        <span className="rounded-full bg-brand/10 px-2 py-0.5 text-xs text-brand">
          {variant.definitionType}
        </span>
        <span className="rounded-full bg-surface-alt px-2 py-0.5 text-xs text-text-muted">
          {variant.model}
        </span>
        {!isNaN(temp) && (
          <span
            className="rounded-full bg-surface-alt px-2 py-0.5 text-xs text-text-muted"
            title="Temperature"
          >
            🌡️ {variant.temperature}
          </span>
        )}
      </div>
      <button
        onClick={() => onSelect(variant)}
        className="mt-auto rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
        aria-label={`Start Chat with ${variant.name}`}
      >
        Start Chat
      </button>
    </div>
  );
};

export default VariantCard;
