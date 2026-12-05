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
          ? 'border-brand bg-brand/5 ring-brand/30 ring-2'
          : 'border-border bg-surface hover:border-brand/50'
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-text font-semibold">{variant.name}</h3>
        {isFeatured && (
          <span className="bg-warning-100 text-warning-700 rounded-full px-2 py-0.5 text-xs font-medium">
            ⭐ Featured
          </span>
        )}
      </div>
      <p className="text-text-muted mb-3 line-clamp-2 flex-1 text-sm">{variant.description}</p>
      <div className="mb-3 flex flex-wrap gap-1.5">
        <span className="bg-brand/10 text-brand rounded-full px-2 py-0.5 text-xs">
          {variant.definitionType}
        </span>
        <span className="bg-surface-alt text-text-muted rounded-full px-2 py-0.5 text-xs">
          {variant.model}
        </span>
        {!isNaN(temp) && (
          <span
            className="bg-surface-alt text-text-muted rounded-full px-2 py-0.5 text-xs"
            title="Temperature"
          >
            🌡️ {variant.temperature}
          </span>
        )}
      </div>
      <button
        onClick={() => onSelect(variant)}
        className="bg-brand hover:bg-brand-hover mt-auto rounded-md px-4 py-2 text-sm font-medium text-white transition-colors"
        aria-label={`Start Chat with ${variant.name}`}
      >
        Start Chat
      </button>
    </div>
  );
};

export default VariantCard;
