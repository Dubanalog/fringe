/** Whether the app runs on a Mac, where Ctrl shortcuts are pressed with ⌘. */
export const isMac = /Mac/i.test(navigator.platform || navigator.userAgent);

/**
 * Shortcuts a Mac keyboard can't press as written. Macs have no Insert key, so ⌥Return adds a row
 * (⇧ for above, as with Shift+Ins), and the key labelled Delete is Backspace (⌫).
 */
const macOnly: Record<string, string> = {
  Ins: '⌥↩',
  'Shift+Ins': '⌥⇧↩',
  'Ctrl+Del': '⌘⌫',
  // Redo is ⇧⌘Z on a Mac.
  'Ctrl+Y': '⇧⌘Z',
};

/**
 * A shortcut as the system writes it: "Ctrl+Z" stays on Windows and Linux and is "⌘Z" on a Mac.
 * Ctrl+Tab stays Ctrl on a Mac too (⌘Tab is the system's).
 */
export function keys(shortcut: string): string {
  if (!isMac || /^Ctrl\+(Shift\+)?Tab$/.test(shortcut)) return shortcut;
  return (
    macOnly[shortcut] ??
    shortcut.replace(/Ctrl\+/g, '⌘').replace(/Shift\+/g, '⇧').replace(/Alt\+/g, '⌥')
  );
}
