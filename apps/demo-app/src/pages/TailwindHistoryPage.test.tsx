import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { SEOProvider } from '../contexts/SEOContext';
import { TailwindHistoryPage } from './TailwindHistoryPage';

const themeMatrix = [
  ['material', 'light'],
  ['minimal', 'dark'],
  ['brutalist', 'light'],
] as const;

const renderPage = () =>
  render(
    <BrowserRouter>
      <SEOProvider>
        <TailwindHistoryPage />
      </SEOProvider>
    </BrowserRouter>
  );

describe('TailwindHistoryPage', () => {
  it('renders the page heading', () => {
    renderPage();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /The History of Tailwind CSS/i
    );
  });

  it('shows the milestone timeline from the first release to Shopify', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: /Major milestones/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'v0.1.0 released' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'v4.0' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Tailwind Labs joins Shopify/i })
    ).toBeInTheDocument();
  });

  it('lists the lead creators', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: /Lead creators/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Adam Wathan' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Steve Schoger' })).toBeInTheDocument();
  });

  it('covers future prospects and cites sources in new tabs', () => {
    renderPage();
    expect(screen.getByRole('heading', { name: /Future prospects/i })).toBeInTheDocument();
    const source = screen.getByRole('link', { name: /Tailwind Labs is joining Shopify/i });
    expect(source).toHaveAttribute('target', '_blank');
    expect(source).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it.each(themeMatrix)('keeps history content available under %s %s mode', (themeId, mode) => {
    document.documentElement.dataset.theme = themeId;
    document.documentElement.dataset.themeMode = mode;
    document.documentElement.classList.toggle('dark', mode === 'dark');

    renderPage();

    expect(
      screen.getByRole('heading', { level: 1, name: /The History of Tailwind CSS/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /component showcase/i })).toHaveAttribute(
      'href',
      '/design-system'
    );
  });
});
