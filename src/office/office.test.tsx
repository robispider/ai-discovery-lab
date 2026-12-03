import { describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { AppRoutes } from '../app/App';
import { pickBi } from '../i18n';
import { useLab, type Lang } from '../store/useLab';
import { answerFor, PARTS, type Chosen } from './clear-prompt/content';
import { OFFICE_GROUPS, OFFICE_LESSONS } from './registry';
import { CHARTER_PROMPT } from './sources/mopa-charter';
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
    expect(new Set(listed.map((l) => l.id)).size).toBe(OFFICE_LESSONS.length);
    expect(listed).toEqual(OFFICE_LESSONS);
    expect(listed.map((l) => l.n)).toEqual(listed.map((_, index) => index + 1));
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
    expect(screen.getByRole('link', { name: /Write a clear prompt.*Reached last step/ })).toBeInTheDocument();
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

describe('example prompts and cheat sheets', () => {
  function dialogIn(container: HTMLElement, selector = 'dialog') {
    const dialog = container.querySelector<HTMLDialogElement>(selector)!;
    // JSDOM does not implement the native dialog methods.
    Object.assign(dialog, {
      showModal: () => dialog.setAttribute('open', ''),
      close: () => {
        dialog.removeAttribute('open');
        dialog.dispatchEvent(new Event('close'));
      },
    });
    return dialog;
  }

  it.each([
    ['improve-the-answer', 'Memo 24, issued 4 February'],
    ['letters-and-emails', 'Ten days! Where is my order?!'],
    ['reports-and-minutes', 'Karim buys chairs'],
    ['excel-and-translation', 'Paper,Sales,500'],
    ['circular-to-notice', 'Tracker, row 4'],
    ['posters-video-voice', 'Friday 12 June, 9 am, City Park'],
  ])('copies a self-contained example from %s', async (id, sample) => {
    const user = userEvent.setup();
    const { container } = renderAt(`/office/${id}`);
    const dialog = dialogIn(container);
    expect(dialog).not.toHaveAttribute('open');
    await user.click(screen.getByRole('button', { name: 'Try an example prompt' }));
    expect(dialog).toHaveAttribute('open');
    const prompt = dialog.querySelector('pre')?.textContent;
    expect(prompt).toContain(sample);
    expect(within(dialog).getByText('What to look for')).toBeVisible();
    await user.click(within(dialog).getByRole('button', { name: 'Copy example prompt' }));
    expect(await navigator.clipboard.readText()).toBe(prompt);
    await user.click(within(dialog).getByRole('button', { name: 'Close' }));
    expect(dialog).not.toHaveAttribute('open');
    expect(screen.getByRole('button', { name: /The problem/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('switches to a Bangla translation example with its full sample text', async () => {
    const user = userEvent.setup();
    const { container } = renderAt('/office/excel-and-translation');
    const dialog = dialogIn(container);
    await user.click(screen.getByRole('button', { name: 'বাংলা' }));
    await user.click(screen.getByRole('button', { name: 'নমুনা প্রম্পট দিয়ে পরীক্ষা করুন' }));
    await user.click(within(dialog).getByRole('button', { name: 'অনুবাদ করে অর্থ মিলিয়ে দেখুন' }));
    await user.click(within(dialog).getByRole('button', { name: 'নমুনা প্রম্পট কপি করুন' }));
    const text = await navigator.clipboard.readText();
    expect(text).toContain('শুক্রবারের আগে ফরম পাঠান।');
    expect(text).toContain('পরিচয়পত্রের ফটোকপি আনুন।');
  });

  it('lists nine templates from lessons 5 through 10 on the course home', async () => {
    const user = userEvent.setup();
    const { container } = renderAt('/office');
    const dialog = dialogIn(container, '.office-cheat-dialog');
    await user.click(screen.getByRole('button', { name: 'Prompt cheat sheet' }));
    const sheet = within(dialog);
    expect(sheet.getAllByRole('heading', { level: 3 })).toHaveLength(6);
    expect(sheet.getAllByRole('listitem')).toHaveLength(9);
    expect(sheet.getAllByText('Check', { exact: true })).toHaveLength(9);
    await user.click(sheet.getByRole('link', { name: '10. Posters, video and voice' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Posters, video and voice' })).toBeVisible();
  });

  it('copies a reusable Bangla template and returns to the same exercise', async () => {
    const user = userEvent.setup();
    const { container } = renderAt('/office/excel-and-translation');
    const dialog = dialogIn(container, '.office-cheat-dialog');
    const tryStep = screen.getByRole('button', { name: /Try it/ });
    await user.click(tryStep);
    await user.click(screen.getByRole('button', { name: 'বাংলা' }));
    await user.click(screen.getByRole('button', { name: 'প্রম্পটের সংক্ষিপ্ত গাইড' }));
    const sheet = within(dialog);
    expect(sheet.getAllByRole('listitem')).toHaveLength(2);
    const template = sheet.getByText(/^\[লেখা\] \[লক্ষ্য ভাষা\]/);
    const item = within(template.closest('li')!);
    await user.click(item.getByRole('button', { name: 'টেমপ্লেট কপি করুন' }));
    expect(await navigator.clipboard.readText()).toBe(template.textContent);
    await user.click(sheet.getByRole('button', { name: 'বন্ধ করুন' }));
    expect(dialog).not.toHaveAttribute('open');
    expect(tryStep).toHaveAttribute('aria-pressed', 'true');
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
    await user.click(screen.getByRole('button', { name: 'A phone call' }));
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

  it('fixes a wrong fact in the project, not in the rules', async () => {
    const user = await open('why-a-project', /Try it/);
    await user.click(screen.getByRole('button', { name: 'Rules' }));
    expect(screen.getByRole('status')).toHaveTextContent('Try again');
    await user.click(screen.getByRole('button', { name: 'Office information' }));
    expect(screen.getByRole('status')).toHaveTextContent('Yes.');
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
    for (const name of [/Sumi Ahmed/, /TRAIN-A17/, /Example Lane/, /medical visit/])
      await user.click(screen.getByRole('button', { name }));
    expect(screen.getByRole('status')).toHaveTextContent('Only the general question is needed');
    const masked = screen.getByRole('heading', { name: 'Partially masked application' }).closest('section')!;
    expect(within(masked).getByText('Which form should I use to request information?')).toBeVisible();
  });

  it('copies only the reviewed, editable text and resets review when either text changes', async () => {
    const user = await open('use-ai-safely', /Use it at work/);
    const output = screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Text to review' });
    const review = screen.getByRole('checkbox', { name: /I checked this copy/ });
    const copy = screen.getByRole('button', { name: 'Copy reviewed text' });
    expect(output.value).toContain('Sumi Ahmed');
    expect(output.value).toContain('[email]');
    expect(copy).toBeDisabled();
    await user.clear(output);
    await user.type(output, 'Write a reply for a late order.');
    await user.click(review);
    await user.click(copy);
    expect(await navigator.clipboard.readText()).toBe('Write a reply for a late order.');
    await user.type(output, ' Thank you.');
    expect(copy).toBeDisabled();
    await user.click(review);
    await user.type(screen.getByRole('textbox', { name: /Your message/ }), ' More details.');
    expect(screen.getByRole('button', { name: 'Copy reviewed text' })).toBeDisabled();
    await user.clear(screen.getByRole('textbox', { name: 'Text to review' }));
    expect(screen.getByRole('checkbox', { name: /I checked this copy/ })).toBeDisabled();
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
    // The prompt under 80 words is usable even without a role.
    expect(blanks(mixes[15])).toBe(0);
    expect(blanks({ ...mixes[15], role: false })).toBe(0);
    expect(answer(mixes[15]).split(/\s+/).length).toBeLessThan(80);
  });

  it('fills the blanks as parts are added, and keeps them when the learner goes back', async () => {
    const user = userEvent.setup();
    renderAt('/office/clear-prompt');
    await user.click(screen.getByRole('button', { name: 'Meeting email' }));
    expect(screen.getByRole('status')).toHaveTextContent('Here is your email!');
    await user.click(screen.getByRole('button', { name: 'who?' }));
    expect(screen.getByRole('status')).toHaveTextContent('(1/5)');
    await user.click(screen.getByRole('button', { name: /See the difference/ }));
    await user.click(screen.getByRole('button', { name: 'Meeting email' }));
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
    expect(screen.queryByRole('textbox', { name: 'Role' })).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Copy prompt' }));
    expect(await navigator.clipboard.readText()).toBe(CHARTER_PROMPT.en);
    await user.click(screen.getByRole('button', { name: /^Notice$/ }));
    expect(screen.getByRole<HTMLTextAreaElement>('textbox', { name: 'Context' }).value).toContain(
      'current circular for facts',
    );
    await user.click(screen.getByRole('button', { name: 'Copy prompt' }));
    expect(await navigator.clipboard.readText()).toContain('layout only');
    expect(await navigator.clipboard.readText()).not.toContain('Friday');
    await user.click(screen.getByRole('button', { name: 'Complaint reply' }));
    const context = screen.getByRole('textbox', { name: /Context/ });
    await user.clear(context);
    await user.type(context, 'A parcel is lost.');
    await user.click(screen.getByRole('button', { name: 'Copy prompt' }));
    expect(await navigator.clipboard.readText()).toMatch(/^A parcel is lost\. Write a reply/);
    expect(screen.getByText(/^Copied/)).toBeInTheDocument();

    await user.click(screen.getByRole('checkbox', { name: /Include an optional role/ }));
    expect(screen.getByRole('textbox', { name: 'Role' })).toHaveValue('You work in customer service.');

    const blocked = vi.spyOn(navigator.clipboard, 'writeText').mockRejectedValue(new Error('not allowed'));
    const originalExecCommand = document.execCommand;
    const execCommand = vi.fn(() => true);
    document.execCommand = execCommand;
    try {
      await user.type(context, ' Sorry!');
      expect(screen.queryByText(/^Copied/)).not.toBeInTheDocument();
      await user.click(screen.getByRole('button', { name: 'Copy prompt' }));
      expect(execCommand).toHaveBeenCalledWith('copy');
      expect(await screen.findByText(/^Copied/)).toBeInTheDocument();
    } finally {
      blocked.mockRestore();
      document.execCommand = originalExecCommand;
    }
  });
});

describe('choosing a tool and checking evidence', () => {
  it('preserves the illustrated assistant demo alongside the charter example', async () => {
    const user = await open('which-tool', /The problem/);
    const reveal = screen.getByRole('button', { name: 'Show sample answer' });
    const problem = within(reveal.closest<HTMLElement>('.office-slide-problem')!);
    await user.click(reveal);
    expect(problem.getByText(/20 calendar days/)).toBeVisible();
    await user.click(problem.getByRole('button', { name: 'Four assistants' }));
    await user.click(problem.getByRole('button', { name: /^ChatGPT$/ }));
    expect(problem.getByText('We are sorry your parcel is late.')).toBeVisible();
  });

  it('uses document lookup for a saved charter and public search for the current version', async () => {
    const user = await open('which-tool', /Try it/);
    await user.click(screen.getByRole('button', { name: 'Document lookup' }));
    expect(screen.getByRole('status')).toHaveTextContent('checks the known copy');
    await user.click(screen.getByRole('button', { name: 'Current charter' }));
    await user.click(screen.getByRole('button', { name: 'Public web search' }));
    expect(screen.getByRole('status')).toHaveTextContent('compare the official page');
  });

  it('scores prepared samples offline and flags a correct answer with the wrong row', async () => {
    const user = await open('which-tool', /Use it at work/);
    await user.click(screen.getByRole('button', { name: 'Check my review' }));
    expect(screen.getByText(/Answer score: 0\/3/)).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Classroom answer B' }));
    for (const name of ['Accurate facts and conditions', 'Explicit unknown']) {
      await user.click(screen.getByRole('checkbox', { name }));
    }
    await user.click(screen.getByRole('button', { name: 'Check my review' }));
    expect(screen.getByText(/Answer score: 2\/3\. Your review: 3\/3/)).toBeVisible();
    expect(screen.getByText(/Cite Administration, citizen services, row 1/)).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Compare live tools' }));
    await user.click(screen.getByRole('button', { name: 'Copy prompt' }));
    expect(await navigator.clipboard.readText()).toBe(CHARTER_PROMPT.en);
  });

  it('copies the shared charter prompt in Bangla', async () => {
    const user = await open('clear-prompt', /Use it at work/);
    await user.click(screen.getByRole('button', { name: 'বাংলা' }));
    await user.click(screen.getByRole('button', { name: /প্রম্পট কপি/ }));
    expect(await navigator.clipboard.readText()).toBe(CHARTER_PROMPT.bn);
  });
});

describe('document verification', () => {
  it('shows how a vague shortening request loses the memo facts', async () => {
    const user = await open('improve-the-answer', /Try it/);
    await user.click(screen.getByRole('button', { name: 'A memo for staff' }));
    await user.click(screen.getByRole('button', { name: 'Make it shorter' }));
    expect(screen.getByText('Please send your service totals to the Planning Desk.')).toBeVisible();
    await user.click(screen.getByRole('button', { name: /keep the memo number/ }));
    expect(screen.getByText(/^Memo 24, 4 February/)).toHaveTextContent('Planning Desk by 12 February');
  });

  it('keeps the draft locked until the learner chooses supported facts and copies the review notes with it', async () => {
    const user = await open('circular-to-notice', /Use it at work/);
    const copy = screen.getByRole('button', { name: 'Copy draft and review notes' });
    const deadline = screen.getByRole('combobox', { name: /Draft registration deadline/ });
    const owner = screen.getByRole('combobox', { name: 'Responsible officer' });
    expect(copy).toBeDisabled();
    await user.selectOptions(deadline, 'tracker');
    await user.selectOptions(owner, 'pending');
    expect(copy).toBeDisabled();
    await user.selectOptions(deadline, 'signed');
    await user.selectOptions(owner, 'secretary');
    expect(copy).toBeDisabled();
    await user.selectOptions(owner, 'pending');
    await user.click(copy);
    const draft = await navigator.clipboard.readText();
    expect(draft).toContain('Registration deadline: 12 February 2027');
    expect(draft).toContain('tracker row 4 says 15 February');
    expect(draft).toContain('Confirm the responsible officer');

    await user.click(screen.getByRole('button', { name: /Remember/ }));
    await user.click(screen.getByRole('button', { name: /Next lesson/ }));
    expect(screen.getByRole('heading', { name: 'Posters, video and voice' })).toBeInTheDocument();
  });
});
