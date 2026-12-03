import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../../app/App';
import { splitIntoTokens } from './tokenize';

function renderLesson() {
  return render(
    <MemoryRouter initialEntries={['/office/what-ai-can-do']}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('what-ai-can-do interactive terminology and slides', () => {
  it('splits words, sub-words, numbers and Bangla into readable token chunks', () => {
    expect(splitIntoTokens('Server repair: 10am')).toEqual(['Server', 'repair', ':', '10', 'am']);
    expect(splitIntoTokens('unbelievable')).toEqual(['un', 'believ', 'able']);
    expect(splitIntoTokens('2026-12-03')).toEqual(['202', '6', '-', '12', '-', '03']);
    expect(splitIntoTokens('সার্ভার মেরামত:')).toEqual(['সার্', 'ভার', 'মেরামত', ':']);
  });

  it('opens the interactive terminology demos inside the main lesson stage and preserves slide progress', async () => {
    const user = userEvent.setup();
    renderLesson();

    const stage = screen.getByRole('region', { name: "What AI can and can't do" });
    const guide = screen.getByRole('complementary', { name: 'Quick guide' });

    // Give one sticky note on Step 1 first so we can verify returning keeps it.
    await user.click(within(stage).getByRole('button', { name: /service closed/ }));
    expect(within(stage).getByRole('button', { name: /service closed/ })).toHaveAttribute('aria-pressed', 'true');

    // Open the main-stage terminology studio from the Context chip on Step 1.
    await user.click(within(stage).getByRole('button', { name: 'Context' }));
    expect(within(stage).getByText(/On the AI’s desk/)).toBeInTheDocument();
    expect(within(stage).getByText(/2011\? — guessing!/)).toBeInTheDocument();
    await user.click(within(stage).getByRole('button', { name: /\+ Opened in 2014/ }));
    expect(within(stage).getByText(/Our office opened in 2014/)).toBeInTheDocument();

    // Switch to Token directly inside the main stage tabs and type a word.
    await user.click(within(stage).getByRole('button', { name: /Token/ }));
    const input = within(stage).getByRole('textbox', { name: 'Your text' });
    await user.clear(input);
    await user.type(input, 'unbelievable!');
    expect(within(stage).getByText('un')).toBeInTheDocument();
    expect(within(stage).getByText('believ')).toBeInTheDocument();
    expect(within(stage).getByText('able')).toBeInTheDocument();

    // Switch to Model from the right-hand Quick guide panel — renders inside the main stage.
    const words = within(guide).getByRole('group', { name: 'Five words to know' });
    await user.click(within(words).getByRole('button', { name: /Model/ }));
    expect(within(stage).getByText('App vs Model')).toBeInTheDocument();

    // Return to Step 1 and confirm the sticky note stayed given.
    await user.click(within(stage).getByRole('button', { name: /Back to step 1/ }));
    expect(within(stage).getByRole('button', { name: /service closed/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('labels sorted tasks in trays and names the answered card in feedback', async () => {
    const user = userEvent.setup();
    renderLesson();

    await user.click(screen.getByRole('button', { name: /Try it/ }));
    await user.click(screen.getByRole('button', { name: /AI drafts it/ }));

    expect(screen.getByRole('status')).toHaveTextContent('Thank-you email → AI drafts it.');
    expect(screen.getByRole('button', { name: /AI drafts it/ })).toHaveTextContent('Thank-you email');
  });

  it('previews a live sample AI output from the learner’s notes on Step 4', async () => {
    const user = userEvent.setup();
    renderLesson();

    await user.click(screen.getByRole('button', { name: /Use it at work/ }));
    const whatBox = screen.getByRole('textbox', { name: 'What?' });
    await user.clear(whatBox);
    await user.type(whatBox, 'main gate closed');

    await user.click(screen.getByRole('button', { name: /Preview sample AI output/ }));
    expect(screen.getByText(/Please be informed that main gate closed/)).toBeInTheDocument();
  });

  it('animates and steps through the full PC → Internet → Token → Model → PC flow in the main stage', async () => {
    const user = userEvent.setup();
    renderLesson();

    const stage = screen.getByRole('region', { name: "What AI can and can't do" });
    await user.click(within(stage).getByRole('button', { name: /Full flow/ }));
    expect(within(stage).getByText('You type a prompt on your PC')).toBeInTheDocument();

    await user.click(within(stage).getByRole('button', { name: '2. Internet' }));
    expect(within(stage).getByText(/Encrypted packet in transit/)).toBeInTheDocument();

    await user.click(within(stage).getByRole('button', { name: '3. Tokens' }));
    expect(within(stage).getByText(/tokens created from your prompt/)).toBeInTheDocument();

    await user.click(within(stage).getByRole('button', { name: '4. Model' }));
    expect(within(stage).getByText(/Next-word odds/)).toBeInTheDocument();

    await user.click(within(stage).getByRole('button', { name: '6. Your PC' }));
    expect(within(stage).getByText(/On your PC screen/)).toBeInTheDocument();

    // Jumping from a flow stage to its interactive terminology studio works seamlessly.
    await user.click(within(stage).getByRole('button', { name: /Explore Output/ }));
    expect(within(stage).getByText('Shape the same facts')).toBeInTheDocument();
  });
});
