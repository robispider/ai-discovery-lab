/**
 * Copies text. Browsers allow the clipboard API only on https and localhost, so phones that open
 * the lab over the classroom Wi-Fi (http://192.168…) use the older copy command instead.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const before = document.activeElement;
    const area = document.createElement('textarea');
    area.value = text;
    area.readOnly = true;
    area.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      // Not supported: the learner is asked to copy the text by hand.
    }
    area.remove();
    if (before instanceof HTMLElement) before.focus({ preventScroll: true });
    return ok;
  }
}
