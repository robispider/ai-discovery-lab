import '@testing-library/jest-dom/vitest';
import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { useDraft } from '../office/draft';
import { useOffice } from '../office/store';
import { useLab } from '../store/useLab';

afterEach(() => {
  cleanup();
  localStorage.clear();
  useLab.setState(useLab.getInitialState(), true);
  useOffice.setState(useOffice.getInitialState(), true);
  useDraft.setState(useDraft.getInitialState(), true);
});
