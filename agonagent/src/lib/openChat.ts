export function openChat(prefill?: string) {
  window.dispatchEvent(new CustomEvent('shopbot:open', { detail: { prefill } }))
}
