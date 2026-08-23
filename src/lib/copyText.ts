/**
 * Copy text to the clipboard, with a fallback for contexts where the async
 * Clipboard API isn't available.
 *
 * `navigator.clipboard` requires a SECURE context — it's undefined on plain
 * http:// origins (a LAN preview on a phone, say) even in current browsers.
 * The execCommand path is deprecated but still works there, so the button
 * degrades to "it still copies" rather than "it silently does nothing".
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Permission denied or a non-secure context — fall through and try the
    // legacy path before giving up.
  }

  try {
    const ta = document.createElement('textarea')
    ta.value = text
    // Kept off-screen rather than display:none — a hidden element can't be
    // selected, which is the whole mechanism here.
    ta.setAttribute('readonly', '')
    ta.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch {
    return false
  }
}
