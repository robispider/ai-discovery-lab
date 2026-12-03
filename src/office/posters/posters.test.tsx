import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../../app/App';
import { ART_STYLES, buildStylePrompt, LAYOUTS, MOODS } from './styles';

function renderLesson10() {
  return render(
    <MemoryRouter initialEntries={['/office/posters-video-voice']}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('lesson 10 visual styles & combinations screen', () => {
  it('builds ready-to-use prompts in English and Bangla with no-text guidance', () => {
    const enPrompt = buildStylePrompt({
      topic: 'Vaccination drive',
      style: ART_STYLES[2], // Isometric 3D
      mood: MOODS[2], // Official navy
      layout: LAYOUTS[2], // Side banner
      lang: 'en',
    });
    expect(enPrompt).toContain('Vaccination drive');
    expect(enPrompt).toContain('isometric 3D');
    expect(enPrompt).toContain('navy blue');
    expect(enPrompt).toContain('open space on the left');
    expect(enPrompt).toContain('Do not include any text');

    const bnPrompt = buildStylePrompt({
      topic: 'স্বাস্থ্য ক্যাম্প',
      style: ART_STYLES[5], // Folk print
      mood: MOODS[1], // Warm sunset
      layout: LAYOUTS[0], // Top space
      lang: 'bn',
    });
    expect(bnPrompt).toContain('স্বাস্থ্য ক্যাম্প');
    expect(bnPrompt).toContain('লোকশিল্প');
    expect(bnPrompt).toContain('কোনো লেখা বা অক্ষর দিও না');
  });

  it('opens the Style guide screen, applies ready-made combos, coaches custom mixes, and copies the prompt', async () => {
    const user = userEvent.setup();
    renderLesson10();

    const stage = screen.getByRole('region', { name: 'Posters, video and voice' });

    // Open Style guide from Slide 2 shortcut and verify Back returns to Step 2.
    await user.click(within(stage).getByRole('button', { name: /See the difference/ }));
    await user.click(within(stage).getByRole('button', { name: /Explore art styles/ }));
    expect(within(stage).getByText('Visual styles & combinations')).toBeInTheDocument();

    // Pick a ready-made combo and confirm all three controls update.
    await user.click(within(stage).getByRole('button', { name: 'B&W handout' }));
    expect(within(stage).getByRole('button', { name: 'Ink line art' })).toHaveAttribute('aria-pressed', 'true');
    expect(within(stage).getByRole('button', { name: 'Print ink' })).toHaveAttribute('aria-pressed', 'true');
    expect(within(stage).getByRole('button', { name: 'Top space' })).toHaveAttribute('aria-pressed', 'true');
    expect(within(stage).getByText(/black-and-white office photocopying/)).toBeInTheDocument();

    // Switch to a tricky mix (Watercolor + Print ink) and confirm the combination tip warns gently.
    await user.click(within(stage).getByRole('button', { name: 'Watercolor' }));
    expect(within(stage).getByText(/faded on B&W copiers/)).toBeInTheDocument();

    // Mix a custom combo with a custom topic and copy the prompt.
    await user.click(within(stage).getByRole('button', { name: 'Warm sunset' }));
    await user.click(within(stage).getByRole('button', { name: 'Badge' }));
    const topicInput = within(stage).getByRole('textbox', { name: 'Your topic' });
    await user.clear(topicInput);
    await user.type(topicInput, 'Book fair');

    await user.click(within(stage).getByRole('button', { name: 'Copy prompt' }));
    const copied = await navigator.clipboard.readText();
    expect(copied).toContain('Book fair');
    expect(copied).toContain('soft watercolor painting');
    expect(copied).toContain('warm golden sunset');
    expect(copied).toContain('centered circular emblem');

    // Return to Step 2 cleanly.
    await user.click(within(stage).getByRole('button', { name: /Back to step 2/ }));
    expect(within(stage).getByRole('button', { name: /Explore art styles/ })).toBeVisible();
  });

  it('supports Bangla and lets Bangla learners switch to English prompt keywords for image tools', async () => {
    const user = userEvent.setup();
    renderLesson10();

    await user.click(screen.getByRole('button', { name: 'বাংলা' }));
    const stage = screen.getByRole('region', { name: 'পোস্টার, ভিডিও ও কণ্ঠ' });
    await user.click(within(stage).getByRole('button', { name: /স্টাইল গাইড/ }));

    expect(within(stage).getByText('ভিজ্যুয়াল স্টাইল ও সমন্বয়')).toBeInTheDocument();
    await user.click(within(stage).getByRole('button', { name: 'উৎসব ব্যানার' }));
    await user.click(within(stage).getByRole('button', { name: /প্রম্পট কপি/ }));
    expect(await navigator.clipboard.readText()).toContain('লোকশিল্প উডব্লক প্রিন্ট');

    // Toggle English keywords mode while staying in Bangla UI.
    await user.click(within(stage).getByRole('button', { name: 'English keywords' }));
    await user.click(within(stage).getByRole('button', { name: /প্রম্পট কপি/ }));
    const englishCopy = await navigator.clipboard.readText();
    expect(englishCopy).toContain('traditional folk woodblock print');
    expect(englishCopy).toContain('Do not include any text');
  });
});
