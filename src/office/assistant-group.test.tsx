import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../app/App';
import { ANTIGRAVITY, CHATGPT, CLAUDE } from './tools/tools';

const open = async (id: string, slide: RegExp) => {
  const user = userEvent.setup();
  const { unmount } = render(
    <MemoryRouter initialEntries={[`/office/${id}`]}>
      <AppRoutes />
    </MemoryRouter>,
  );
  await user.click(screen.getByRole('button', { name: slide }));
  return { user, unmount };
};
const press = (user: ReturnType<typeof userEvent.setup>, name: string | RegExp) =>
  user.click(screen.getByRole('button', { name }));

describe('the office assistant lessons', () => {
  it('improves the same notice as the project fills up', async () => {
    const { user } = await open('why-a-project', /See the difference/);
    expect(screen.getByText('[office name]')).toBeVisible();
    await press(user, /^Office information/);
    expect(screen.queryByText('[office name]')).not.toBeInTheDocument();
    await press(user, /^Format/);
    expect(screen.getByText('Subject: Office closed on 16 December')).toBeVisible();
    await press(user, /^Rules/);
    expect(screen.getByRole('status')).toHaveTextContent('You typed one line');
  });

  it.each([CHATGPT, CLAUDE, ANTIGRAVITY])('can be set up on the $name practice screen', async (tool) => {
    const { user } = await open(`set-up-${tool.id}`, /Try it/);
    const page = screen
      .getByRole('heading', { name: `Practice screen: ${tool.name}` })
      .closest<HTMLElement>('.lab-card')!;
    await user.click(within(page).getByRole('button', { name: tool.side[0].en }));
    expect(screen.getByRole('status')).toHaveTextContent(tool.frames[0].say.en);
    for (const { press: next } of tool.frames)
      await user.click(within(page).getByRole('button', { name: next.en.replace(/\s+/g, ' ') }));
    expect(screen.getByRole('status')).toHaveTextContent('Your assistant is ready');
  });

  it('carries the prepared project into the tool, until Settings clears it', async () => {
    const first = await open('set-up-chatgpt', /Use it at work/);
    // No facts yet, so there is no file to save.
    expect(screen.getByRole('link', { name: 'Write it in lesson 12' })).toHaveAttribute(
      'href',
      '/office/prepare-your-project',
    );
    first.unmount();

    const second = await open('prepare-your-project', /Use it at work/);
    await second.user.type(screen.getByRole('textbox', { name: 'Style' }), ' Say citizens.');
    await press(second.user, 'Office information');
    expect(screen.getByRole('button', { name: 'Copy prompt' })).toBeDisabled();
    await second.user.type(screen.getByRole('textbox', { name: 'Opening hours' }), '8 am to 4 pm');
    second.unmount();

    const third = await open('set-up-chatgpt', /Use it at work/);
    await press(third.user, 'Copy the text');
    const text = await navigator.clipboard.readText();
    expect(text).toMatch(/^Rules\n/);
    expect(text).toContain('Say citizens.');
    expect(text).toContain('Format\nNotice: Memo number');
    third.unmount();

    const last = await open('set-up-antigravity', /Use it at work/);
    const file = (name: string) => {
      const link = screen.getByRole('link', { name });
      return [link.getAttribute('download'), decodeURIComponent(link.getAttribute('href')!)];
    };
    expect(file('Save AGENTS.md')).toEqual(['AGENTS.md', `data:text/plain;charset=utf-8,${text}`]);
    expect(file('Save the file')).toEqual([
      'office-information.txt',
      'data:text/plain;charset=utf-8,Opening hours: 8 am to 4 pm',
    ]);

    await last.user.click(screen.getByRole('link', { name: 'Settings' }));
    await press(last.user, /progress/i);
    last.unmount();
    await open('set-up-antigravity', /Use it at work/);
    expect(screen.getByRole('link', { name: 'Write it in lesson 12' })).toBeVisible();
  });

  it('brings a mistake back unless the project has a rule for it', async () => {
    const { user } = await open('give-it-office-work', /The problem/);
    await press(user, 'Correct it in the chat');
    expect(screen.getByRole('status')).toHaveTextContent('The mistake is back');
    await press(user, 'Add a rule to the project');
    expect(screen.getByText(/Dear citizens/)).toBeVisible();
  });
});
