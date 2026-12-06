import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { SEOProvider } from '../contexts/SEOContext';
import { WhyTailwindPage } from './WhyTailwindPage';

const themeMatrix = [
  ['material', 'light'],
  ['minimal', 'dark'],
  ['brutalist', 'light'],
] as const;

const renderPage = () =>
  render(
    <BrowserRouter>
      <SEOProvider>
        <WhyTailwindPage />
      </SEOProvider>
    </BrowserRouter>
  );

describe('WhyTailwindPage', () => {
  it('renders the article heading', () => {
    renderPage();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Why Tailwind CSS/i);
  });

  it('compares Tailwind with every alternative, each with pros and cons', () => {
    renderPage();
    for (const name of [
      'Tailwind CSS',
      'Bootstrap',
      'Modern CSS and CSS Modules',
      'Runtime CSS-in-JS',
      'Zero-runtime CSS-in-JS',
      'UnoCSS',
      'Lightweight and classless frameworks',
    ]) {
      expect(screen.getByRole('heading', { level: 3, name })).toBeInTheDocument();
    }
    expect(screen.getAllByRole('heading', { level: 4, name: 'Pros' })).toHaveLength(7);
    expect(screen.getAllByRole('heading', { level: 4, name: 'Cons' })).toHaveLength(7);
  });

  it('shows the adoption chart with Tailwind first', () => {
    renderPage();
    const adoption = screen.getByRole('region', { name: /Adoption at a glance/i });
    expect(adoption.querySelector('li')).toHaveTextContent(/tailwindcss.*192\.5M/);
  });

  it('switches the recommendation when a project type is chosen', async () => {
    const user = userEvent.setup();
    renderPage();

    const saas = screen.getByRole('button', { name: 'SaaS or product app' });
    const admin = screen.getByRole('button', { name: 'Internal admin tool' });
    expect(saas).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('Tailwind is a strong fit')).toBeInTheDocument();

    await user.click(admin);

    expect(admin).toHaveAttribute('aria-pressed', 'true');
    expect(saas).toHaveAttribute('aria-pressed', 'false');
    expect(screen.getByText('Consider an alternative')).toBeInTheDocument();
    expect(screen.getByText('Bootstrap', { selector: 'p' })).toBeInTheDocument();
  });

  it('opens sources in a new tab', () => {
    renderPage();
    const link = screen.getByRole('link', { name: /Tailwind CSS documentation/i });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it.each(themeMatrix)('keeps article content available under %s %s mode', (themeId, mode) => {
    document.documentElement.dataset.theme = themeId;
    document.documentElement.dataset.themeMode = mode;
    document.documentElement.classList.toggle('dark', mode === 'dark');

    renderPage();

    expect(
      screen.getByRole('heading', { level: 1, name: /Why Tailwind CSS/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /history of Tailwind CSS/i })).toHaveAttribute(
      'href',
      '/tailwind-history'
    );
  });
});
