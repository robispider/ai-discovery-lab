import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../app/App';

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

describe('build your assistant', () => {
  it('answers from a file once it has one', async () => {
    const { user } = await open('office-files', /See the difference/);
    expect(screen.getByText(/Maybe 20 taka/)).toBeVisible();
    await press(user, /Price list/);
    expect(screen.getByText('From: Price list')).toBeVisible();
    expect(screen.getByRole('status')).toHaveTextContent('1 of 3 answers');
  });

  it('catches the wrong day only when a person checks it', async () => {
    const { user } = await open('office-tasks', /See the difference/);
    await press(user, 'Start the task');
    expect(screen.getByRole('status')).toHaveTextContent('wrong day went to everyone');

    await press(user, 'Ask me first');
    await press(user, 'Start the task');
    await press(user, 'Approve and send');
    expect(screen.getByRole('status')).toHaveTextContent('without checking');

    await press(user, 'Start again');
    await press(user, 'Start the task');
    await press(user, 'Monday');
    await press(user, 'Approve and send');
    expect(screen.getByRole('status')).toHaveTextContent('caught the mistake');
  });

  it('shows a fix that breaks another answer, after the tests run again', async () => {
    const { user } = await open('test-and-share', /See the difference/);
    await press(user, /five words/);
    expect(screen.getByRole('status')).toHaveTextContent('Run the tests again');
    await press(user, 'Run all the tests');
    expect(screen.getByRole('status')).toHaveTextContent('broke another');
    await press(user, /every step/);
    await press(user, 'Run all the tests');
    expect(screen.getByRole('status')).toHaveTextContent('All four are good');
  });

  it('counts only the real problems on the setup page', async () => {
    const { user } = await open('test-and-share', /Try it/);
    await press(user, /Its job/);
    expect(screen.getByRole('status')).toHaveTextContent('0 of 3');
    for (const name of [/For help/, /Looked after by/, /Who can change it/]) await press(user, name);
    expect(screen.getByRole('status')).toHaveTextContent('Ready to share');
  });

  it('carries the assistant from lesson to lesson, until Settings clears it', async () => {
    const first = await open('your-own-assistant', /Use it at work/);
    const name = screen.getByRole('textbox', { name: 'Name of your assistant' });
    await first.user.clear(name);
    await first.user.type(name, 'Desk Helper');
    first.unmount();

    const second = await open('office-files', /Use it at work/);
    // Nobody can copy opening hours that were never typed.
    expect(screen.getByRole('button', { name: 'Copy prompt' })).toBeDisabled();
    await second.user.type(screen.getByRole('textbox', { name: 'Opening hours' }), '8 am to 4 pm');
    second.unmount();

    const last = await open('test-and-share', /Use it at work/);
    await press(last.user, 'Copy the whole sheet');
    const sheet = await navigator.clipboard.readText();
    expect(sheet).toMatch(/^Desk Helper\n\nRules\n/);
    expect(sheet).toContain('Facts\nOpening hours: 8 am to 4 pm');
    expect(sheet).toContain('Do not send it until I say yes.');
    expect(sheet).not.toContain('Care');

    await last.user.click(screen.getByRole('link', { name: 'Settings' }));
    await press(last.user, /progress/i);
    last.unmount();
    await open('your-own-assistant', /Use it at work/);
    expect(screen.getByRole('textbox', { name: 'Name of your assistant' })).toHaveValue('Letter Helper');
  });
});
