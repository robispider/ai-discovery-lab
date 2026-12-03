import type { Bi } from '../../i18n';
import { INFO_FILE, PROJECT_NAME } from '../draft';
import { ALL, REQUEST, type PartId } from '../sample';

/** A label that is English on the tool's own screen. */
const ui = (label: string): Bi => ({ en: label, bn: label });

/** What a learner copies or saves for a step. */
export type Gift = 'name' | 'instructions' | 'agents' | 'info' | 'ask';

export interface Step {
  name: Bi;
  /** Where it is in the real tool. */
  where: Bi;
  gifts: Gift[];
}

/** One moment on the practice screen. */
interface Frame {
  step: number;
  say: Bi;
  title: Bi;
  buttons: Bi[];
  press: Bi;
}

export interface Tool {
  id: string;
  name: string;
  url: string;
  /** Two places to type a request. Only the second one remembers. */
  places: { id: string; name: Bi; has: PartId[]; note: Bi }[];
  steps: Step[];
  side: Bi[];
  frames: Frame[];
  guide: { term: Bi; text: Bi }[];
}

const NEW_CHAT = ui('New chat');
const PRIVATE_FILE = ui('citizen-NID-list.xlsx');
const INFO = ui(INFO_FILE);
const PASTE: Bi = { en: 'Paste the rules and format', bn: 'নিয়ম ও ছক পেস্ট করুন' };
const TYPE_NAME: Bi = { en: `Type the name: ${PROJECT_NAME.en}`, bn: `নাম লিখুন: ${PROJECT_NAME.bn}` };

const FORGETS: Bi = {
  en: 'It does not know your office.',
  bn: 'এটি আপনার অফিস চেনে না।',
};
const KNOWS: Bi = {
  en: 'It follows your rules, format and information.',
  bn: 'এটি আপনার নিয়ম, ছক ও তথ্য মেনে চলে।',
};

const ASK_STEP: Step = {
  name: { en: 'Ask in one line', bn: 'এক লাইনে কাজ দিন' },
  where: { en: 'In the project’s chat box', bn: 'Project-এর চ্যাট বক্সে' },
  gifts: ['ask'],
};

const chooseFile = (step: number, title: Bi): Frame => ({
  step,
  say: { en: 'Choose the file about your office.', bn: 'অফিসের তথ্যের ফাইলটি বাছুন।' },
  title,
  buttons: [PRIVATE_FILE, INFO],
  press: INFO,
});

const ask = (step: number): Frame => ({
  step,
  say: { en: 'Send your request.', bn: 'আপনার অনুরোধ পাঠান।' },
  title: PROJECT_NAME,
  buttons: [REQUEST],
  press: REQUEST,
});

/* The labels below were checked on the makers' help pages in December 2026. */

export const CHATGPT: Tool = {
  id: 'chatgpt',
  name: 'ChatGPT',
  url: 'https://chatgpt.com/',
  places: [
    { id: 'chat', name: NEW_CHAT, has: [], note: FORGETS },
    { id: 'project', name: ui('Projects'), has: ALL, note: KNOWS },
  ],
  steps: [
    {
      name: { en: 'Make a project', bn: 'Project বানান' },
      where: {
        en: 'Beside Projects, +, then Create project',
        bn: 'Projects-এর পাশে +, তারপর Create project',
      },
      gifts: ['name'],
    },
    {
      name: { en: 'Add the rules and format', bn: 'নিয়ম ও ছক দিন' },
      where: { en: '•••, Project settings, Instructions', bn: '•••, Project settings, Instructions' },
      gifts: ['instructions'],
    },
    {
      name: { en: 'Add your office information', bn: 'অফিসের তথ্য দিন' },
      where: { en: 'In the project, Add sources', bn: 'Project-এর ভেতরে Add sources' },
      gifts: ['info'],
    },
    ASK_STEP,
  ],
  side: [NEW_CHAT, ui('Projects  +')],
  frames: [
    {
      step: 0,
      say: { en: 'Press + beside Projects.', bn: 'Projects-এর পাশে + চাপুন।' },
      title: ui('ChatGPT'),
      buttons: [],
      press: ui('Projects  +'),
    },
    {
      step: 0,
      say: { en: 'Type the project’s name.', bn: 'Project-এর নাম লিখুন।' },
      title: ui('New project'),
      buttons: [TYPE_NAME],
      press: TYPE_NAME,
    },
    {
      step: 0,
      say: { en: 'Press Create project.', bn: 'Create project চাপুন।' },
      title: PROJECT_NAME,
      buttons: [ui('Create project')],
      press: ui('Create project'),
    },
    {
      step: 1,
      say: { en: 'Open the project’s menu, the three dots.', bn: 'তিনটি ফোঁটায় চাপ দিয়ে মেনু খুলুন।' },
      title: PROJECT_NAME,
      buttons: [ui('Add sources'), ui('•••')],
      press: ui('•••'),
    },
    {
      step: 1,
      say: { en: 'Press Project settings.', bn: 'Project settings চাপুন।' },
      title: ui('•••'),
      buttons: [ui('Project settings')],
      press: ui('Project settings'),
    },
    {
      step: 1,
      say: { en: 'Paste into the Instructions box.', bn: 'Instructions বক্সে পেস্ট করুন।' },
      title: ui('Instructions'),
      buttons: [PASTE],
      press: PASTE,
    },
    {
      step: 2,
      say: { en: 'Press Add sources.', bn: 'Add sources চাপুন।' },
      title: PROJECT_NAME,
      buttons: [ui('Add sources'), ui('•••')],
      press: ui('Add sources'),
    },
    chooseFile(2, ui('Add sources')),
    ask(3),
  ],
  guide: [
    { term: ui('Free'), text: { en: '5 files in each project', bn: 'প্রতি Project-এ ৫টি ফাইল' } },
    {
      term: { en: 'Each job', bn: 'প্রতি কাজ' },
      text: { en: 'A new chat inside the project', bn: 'Project-এর ভেতরে নতুন চ্যাট' },
    },
  ],
};

export const CLAUDE: Tool = {
  id: 'claude',
  name: 'Claude',
  url: 'https://claude.ai/projects',
  places: CHATGPT.places,
  steps: [
    {
      name: { en: 'Make a project', bn: 'Project বানান' },
      where: { en: 'Projects, then + New Project', bn: 'Projects, তারপর + New Project' },
      gifts: ['name'],
    },
    {
      name: { en: 'Add the rules and format', bn: 'নিয়ম ও ছক দিন' },
      where: { en: 'Set project instructions', bn: 'Set project instructions' },
      gifts: ['instructions'],
    },
    {
      name: { en: 'Add your office information', bn: 'অফিসের তথ্য দিন' },
      where: { en: 'On the project’s page, +', bn: 'Project-এর পাতায় +' },
      gifts: ['info'],
    },
    ASK_STEP,
  ],
  side: [NEW_CHAT, ui('Projects')],
  frames: [
    {
      step: 0,
      say: { en: 'Press Projects.', bn: 'Projects চাপুন।' },
      title: ui('Claude'),
      buttons: [],
      press: ui('Projects'),
    },
    {
      step: 0,
      say: { en: 'Press + New Project.', bn: '+ New Project চাপুন।' },
      title: ui('Projects'),
      buttons: [ui('+ New Project')],
      press: ui('+ New Project'),
    },
    {
      step: 0,
      say: { en: 'Type the project’s name.', bn: 'Project-এর নাম লিখুন।' },
      title: ui('New Project'),
      buttons: [TYPE_NAME],
      press: TYPE_NAME,
    },
    {
      step: 1,
      say: { en: 'Press Set project instructions.', bn: 'Set project instructions চাপুন।' },
      title: PROJECT_NAME,
      buttons: [ui('+'), ui('Set project instructions')],
      press: ui('Set project instructions'),
    },
    {
      step: 1,
      say: { en: 'Paste your text.', bn: 'আপনার লেখা পেস্ট করুন।' },
      title: ui('Set project instructions'),
      buttons: [PASTE],
      press: PASTE,
    },
    {
      step: 1,
      say: { en: 'Press Save instructions.', bn: 'Save instructions চাপুন।' },
      title: ui('Set project instructions'),
      buttons: [ui('Save instructions')],
      press: ui('Save instructions'),
    },
    {
      step: 2,
      say: { en: 'Press + to add a file.', bn: 'ফাইল দিতে + চাপুন।' },
      title: PROJECT_NAME,
      buttons: [ui('+'), ui('Set project instructions')],
      press: ui('+'),
    },
    chooseFile(2, ui('+')),
    ask(3),
  ],
  guide: [
    { term: ui('Free'), text: { en: 'Up to 5 projects', bn: 'সর্বোচ্চ ৫টি Project' } },
    {
      term: { en: 'If you see', bn: 'যদি দেখেন' },
      text: { en: '“Project coordinator”: turn it off', bn: '“Project coordinator”: বন্ধ রাখুন' },
    },
    {
      term: { en: 'Each job', bn: 'প্রতি কাজ' },
      text: { en: 'A new chat inside the project', bn: 'Project-এর ভেতরে নতুন চ্যাট' },
    },
  ],
};

const AGENTS = ui('AGENTS.md');
const FOLDER: Bi = { en: `Folder: ${PROJECT_NAME.en}`, bn: `ফোল্ডার: ${PROJECT_NAME.bn}` };

export const ANTIGRAVITY: Tool = {
  id: 'antigravity',
  name: 'Antigravity',
  url: 'https://antigravity.google/download',
  places: [
    { id: 'home', name: ui('Home'), has: [], note: FORGETS },
    { id: 'project', name: { en: 'Your project', bn: 'আপনার Project' }, has: ALL, note: KNOWS },
  ],
  steps: [
    {
      name: { en: 'Put two files in a folder', bn: 'ফোল্ডারে দুটি ফাইল রাখুন' },
      where: { en: 'A new folder on your computer', bn: 'আপনার কম্পিউটারে একটি নতুন ফোল্ডার' },
      gifts: ['agents', 'info'],
    },
    {
      name: { en: 'Make a project', bn: 'Project বানান' },
      where: { en: 'New Project: the folder with a +', bn: 'New Project: + চিহ্নের ফোল্ডার' },
      gifts: [],
    },
    {
      name: { en: 'Add the folder', bn: 'ফোল্ডারটি দিন' },
      where: { en: 'Add Folder, then Create', bn: 'Add Folder, তারপর Create' },
      gifts: [],
    },
    ASK_STEP,
  ],
  side: [ui('Home'), ui('New Project')],
  frames: [
    {
      step: 0,
      say: { en: 'Put your rules and format in the folder.', bn: 'নিয়ম ও ছকের ফাইলটি ফোল্ডারে রাখুন।' },
      title: FOLDER,
      buttons: [PRIVATE_FILE, AGENTS],
      press: AGENTS,
    },
    chooseFile(0, FOLDER),
    {
      step: 1,
      say: { en: 'Press New Project.', bn: 'New Project চাপুন।' },
      title: ui('Antigravity'),
      buttons: [],
      press: ui('New Project'),
    },
    {
      step: 2,
      say: { en: 'Press Add Folder.', bn: 'Add Folder চাপুন।' },
      title: ui('New Project'),
      buttons: [ui('Add Folder')],
      press: ui('Add Folder'),
    },
    {
      step: 2,
      say: { en: 'Choose only your new folder.', bn: 'শুধু আপনার নতুন ফোল্ডারটি বাছুন।' },
      title: ui('Add Folder'),
      buttons: [{ en: 'All my documents', bn: 'আমার সব ফাইল' }, FOLDER],
      press: FOLDER,
    },
    {
      step: 2,
      say: { en: 'Press Create.', bn: 'Create চাপুন।' },
      title: ui('New Project'),
      buttons: [ui('Create')],
      press: ui('Create'),
    },
    ask(3),
  ],
  guide: [
    {
      term: { en: 'First time', bn: 'প্রথমবার' },
      text: { en: 'Choose Knowledge Work', bn: 'Knowledge Work বাছুন' },
    },
    {
      term: { en: 'Safer', bn: 'নিরাপদ' },
      text: {
        en: 'Settings, General, Permission Preset: Request Review',
        bn: 'Settings, General, Permission Preset: Request Review',
      },
    },
    {
      term: { en: 'Needs', bn: 'যা লাগবে' },
      text: { en: 'A computer and a Google account', bn: 'কম্পিউটার ও Google অ্যাকাউন্ট' },
    },
  ],
};
