import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../app/App';
import { pickBi } from '../i18n';
import { useLab, type Lang } from '../store/useLab';
import { answerFor, PARTS, type Chosen } from './clear-prompt/content';
import { OFFICE_GROUPS, OFFICE_LESSONS } from './registry';
import { cleanText } from './stay-safe/clean';

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  );
}

describe('office course', () => {
  it('lists every lesson once, in order, in both languages', () => {
    const listed = OFFICE_GROUPS.flatMap((g) => OFFICE_LESSONS.filter((l) => l.group === g.id));
    expect(listed.map((l) => l.n)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const l of listed) expect(l.title.bn && l.short.bn && l.summary.bn, l.id).toBeTruthy();
  });

  it('switches between the two courses from the left bar and keeps their progress apart', async () => {
    const user = userEvent.setup();
    renderAt('/lesson/3');
    const rail = screen.getByRole('navigation', { name: 'Main' });
    await user.click(within(rail).getByRole('link', { name: 'Office AI' }));
    expect(screen.getByRole('heading', { level: 1, name: 'AI for office work' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /Write a clear prompt/ }));
    expect(screen.getByRole('link', { current: 'page', name: /Clear prompt/ })).toBeInTheDocument();
    for (let i = 0; i < 4; i++) await user.click(screen.getByRole('button', { name: /Next step/ }));
    await user.click(screen.getByRole('button', { name: /Next lesson/ }));
    expect(screen.getByRole('heading', { level: 1, name: 'Improve the answer' })).toBeInTheDocument();
    await user.click(within(rail).getByRole('link', { name: 'Office AI' }));
    expect(screen.getByRole('link', { name: /Write a clear prompt.*Finished/ })).toBeInTheDocument();
    expect(useLab.getState().visited).toEqual([3]);

    await user.click(within(rail).getByRole('link', { name: 'AI Lab' }));
    expect(screen.getByRole('navigation', { name: 'Lessons' })).toBeInTheDocument();
  });

  it('returns to the list for a lesson that does not exist', () => {
    renderAt('/office/no-such-lesson');
    expect(screen.getByRole('heading', { level: 1, name: 'AI for office work' })).toBeInTheDocument();
  });
});

describe('every lesson', () => {
  it.each(OFFICE_LESSONS.map((l) => [l.id, l]))(
    '%s goes through its five slides in both languages',
    async (id) => {
      const user = userEvent.setup();
      for (const lang of ['EN', 'বাংলা']) {
        const { unmount } = renderAt(`/office/${id}`);
        await user.click(screen.getByRole('button', { name: lang }));
        const steps = screen.getByRole('group', { name: /Lesson steps|পাঠের ধাপ/ });
        for (const step of within(steps).getAllByRole('button')) {
          await user.click(step);
          expect(step).toHaveAttribute('aria-pressed', 'true');
        }
        unmount();
      }
    },
  );

  it('has Bangla for every instruction and guide line', () => {
    for (const { id, content } of OFFICE_LESSONS) {
      for (const slide of Object.values(content.slides)) expect(slide.brief.bn, id).toBeTruthy();
      for (const { term, text } of content.guide) expect(term.bn && text.bn, id).toBeTruthy();
    }
  });
});

const open = async (id: string, slide: RegExp) => {
  const user = userEvent.setup();
  renderAt(`/office/${id}`);
  await user.click(screen.getByRole('button', { name: slide }));
  return user;
};

describe('start here and prompting', () => {
  it('writes the notice from the notes the AI was given', async () => {
    const user = await open('what-ai-can-do', /The problem/);
    expect(screen.getByText('[when?]')).toBeInTheDocument();
    for (const name of [/service closed/, /Sunday/, /server repair/, /say sorry/])
      await user.click(screen.getByRole('button', { name }));
    expect(screen.queryByText('[when?]')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('You gave the facts');
  });

  it('shows what happens after a wrong answer to a fake call', async () => {
    const user = await open('use-ai-safely', /Try it/);
    await user.click(screen.getByRole('button', { name: 'Send the money' }));
    expect(screen.getByRole('status')).toHaveTextContent('The money is gone');
    await user.click(screen.getByRole('button', { name: 'Hang up and call my boss' }));
    expect(screen.getByRole('status')).toHaveTextContent('Yes.');
  });

  it('changes the same email, and shows what to type', async () => {
    const user = await open('improve-the-answer', /See the difference/);
    expect(screen.queryByRole('table')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Table' }));
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Put it in a table.');
  });
});

describe('daily work and create more', () => {
  it('puts a letter together only in the right order', async () => {
    const user = await open('letters-and-emails', /Try it/);
    await user.click(screen.getByRole('button', { name: /So please send/ }));
    expect(screen.getByRole('status')).toHaveTextContent('Look for the subject');
    for (const name of [/New address/, /Dear/, /Many addresses/, /So please/, /Thank you/])
      await user.click(screen.getByRole('button', { name }));
    expect(screen.getByRole('status')).toHaveTextContent('Ready to send');
  });

  it('counts only the real mistakes in the minutes', async () => {
    const user = await open('reports-and-minutes', /Try it/);
    await user.click(screen.getByRole('button', { name: '5 June' }));
    expect(screen.getByRole('status')).toHaveTextContent('0 of 3');
    for (const name of ['18 people', 'Nadia', 'Everyone liked the plan.'])
      await user.click(screen.getByRole('button', { name }));
    expect(screen.getByRole('status')).toHaveTextContent('All three found');
  });

  it('recalculates the sheet when a cost or the request changes', async () => {
    const user = await open('excel-and-translation', /See the difference/);
    const answer = () => screen.getByText(/^= /);
    expect(answer()).toHaveTextContent(/^= 1,?000$/);
    await user.click(screen.getByRole('button', { name: 'Raise row 2 from 500' }));
    expect(answer()).toHaveTextContent(/^= 1,?100$/);
    await user.click(screen.getByRole('button', { name: 'Find the biggest cost' }));
    expect(answer()).toHaveTextContent(/^= 2,?000$/);
  });

  it('repairs the assistant with the right rule', async () => {
    const user = await open('your-own-assistant', /Try it/);
    await user.click(screen.getByRole('button', { name: 'Sound more excited.' }));
    expect(screen.getByText(/does not help/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /don’t know, say so/ }));
    expect(screen.getByRole('status')).toHaveTextContent('ask the front desk');
  });
});

describe('safety lesson', () => {
  it('removes emails and long numbers, and keeps dates, times and amounts', () => {
    const clean = (text: string) => cleanText(text, '[email]', '[number]');
    expect(clean('Call +880 1700-000000 or write to a.b@mail.example.com.')).toEqual({
      text: 'Call [number] or write to [email].',
      removed: 2,
    });
    expect(clean('হিসাব ০০১২ ৩৪৫৬ ৭৮৯')).toEqual({ text: 'হিসাব [number]', removed: 1 });
    const kept = 'On 2026-12-03 at 10:30 we paid 1,250,000 for 12 desks.';
    expect(clean(kept)).toEqual({ text: kept, removed: 0 });
  });

  it('counts down the private details as they are removed', async () => {
    const user = userEvent.setup();
    renderAt('/office/use-ai-safely');
    await user.click(screen.getByRole('button', { name: /See the difference/ }));
    expect(screen.getByRole('status')).toHaveTextContent('4 private details left');
    for (const name of [/Rahim/, /ID/, /phone/, /0012/])
      await user.click(screen.getByRole('button', { name }));
    expect(screen.getByRole('status')).toHaveTextContent('Safe to paste');
    expect(
      screen.getByText('Write a polite reply to a customer. The refund has not reached the bank account.'),
    ).toBeInTheDocument();
  });
});

describe('clear prompt lesson', () => {
  const mixes: Chosen[] = Array.from({ length: 16 }, (_, i) => ({
    role: !!(i & 1),
    context: !!(i & 2),
    task: !!(i & 4),
    format: !!(i & 8),
  }));

  it.each<Lang>(['en', 'bn'])('never adds blanks when a part is added (%s)', (lang) => {
    const answer = (on: Chosen) =>
      answerFor(on)
        .flat()
        .map((p) => pickBi(p.text, lang).text)
        .join(' ');
    const blanks = (on: Chosen) => answer(on).split('[').length - 1;
    for (const on of mixes) {
      for (const p of PARTS) expect(blanks({ ...on, [p]: true })).toBeLessThanOrEqual(blanks(on));
    }
    // The finished prompt asks for under 80 words, and nothing is left to fill in.
    expect(blanks(mixes[15])).toBe(0);
    expect(answer(mixes[15]).split(/\s+/).length).toBeLessThan(80);
  });

  it('fills the blanks as parts are added, and keeps them when the learner goes back', async () => {
    const user = userEvent.setup();
    renderAt('/office/clear-prompt');
    expect(screen.getByRole('status')).toHaveTextContent('Here is your email!');
    await user.click(screen.getByRole('button', { name: 'who?' }));
    expect(screen.getByRole('status')).toHaveTextContent('(1/5)');
    await user.click(screen.getByRole('button', { name: /See the difference/ }));
    const parts = screen.getByRole('group', { name: 'Parts of the prompt' });
    for (const button of within(parts).getAllByRole('button')) await user.click(button);
    expect(screen.getByRole('status')).toHaveTextContent('No blanks');
    await user.click(screen.getByRole('button', { name: /The problem/ }));
    await user.click(screen.getByRole('button', { name: /See the difference/ }));
    expect(screen.getByRole('status')).toHaveTextContent('No blanks');
  });

  it('copies an edited prompt, also where the clipboard API is blocked', async () => {
    const user = userEvent.setup();
    renderAt('/office/clear-prompt');
    await user.click(screen.getByRole('button', { name: /Use it at work/ }));
    await user.click(screen.getByRole('button', { name: 'Complaint reply' }));
    const context = screen.getByRole('textbox', { name: /Context/ });
    await user.clear(context);
    await user.type(context, 'A parcel is lost.');
    await user.click(screen.getByRole('button', { name: 'Copy prompt' }));
    expect(await navigator.clipboard.readText()).toContain('service. A parcel is lost. Write a reply');
    expect(screen.getByText(/^Copied/)).toBeInTheDocument();

    vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('not allowed'));
    document.execCommand = vi.fn(() => true);
    await user.type(context, ' Sorry!');
    expect(screen.queryByText(/^Copied/)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Copy prompt' }));
    expect(document.execCommand).toHaveBeenCalledWith('copy');
    expect(await screen.findByText(/^Copied/)).toBeInTheDocument();
  });
});
