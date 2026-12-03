const EMAIL = /[^\s@<>()]+@[^\s@<>()]+\.[^\s@<>(),.;]+/g;
/** Seven or more digits, English or Bangla, also when written in groups: 0012 3456-789. */
const LONG_NUMBER = /\+?[0-9০-৯](?:[ -]?[0-9০-৯]){6,}/g;
const DATE = /^(?:[0-9০-৯]{4}-[0-9০-৯]{2}-[0-9০-৯]{2}|[0-9০-৯]{2}-[0-9০-৯]{2}-[0-9০-৯]{4})$/;

/**
 * Replaces email addresses and long numbers (phone, ID, bank) before text goes to an AI tool.
 * It cannot recognise names, addresses or passwords; the lesson tells the learner to remove those.
 */
export function cleanText(text: string, email: string, number: string): { text: string; removed: number } {
  let removed = 0;
  const cleaned = text
    .replace(EMAIL, () => {
      removed++;
      return email;
    })
    .replace(LONG_NUMBER, (found) => {
      if (DATE.test(found)) return found;
      removed++;
      return number;
    });
  return { text: cleaned, removed };
}
