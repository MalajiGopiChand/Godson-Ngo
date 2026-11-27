export function safeLink(input, fallback = '#') {
  if (typeof input !== 'string') return fallback;
  if (/^\/(?!\/)/.test(input) || /^#[\w-]+$/.test(input)) return input;
  try { const url = new URL(input); return ['https:', 'http:', 'mailto:', 'tel:'].includes(url.protocol) ? input : fallback; } catch { return fallback; }
}
export function whatsappLink(number, message) {
  const digits = String(number || '').replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
export function youtubeEmbed(input) {
  try {
    const url = new URL(input);
    const hosts = ['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be'];
    if (!hosts.includes(url.hostname)) return '';
    const id = url.hostname === 'youtu.be' ? url.pathname.slice(1) : url.searchParams.get('v') || url.pathname.split('/').filter(Boolean)[1];
    return /^[\w-]{11}$/.test(id || '') ? `https://www.youtube-nocookie.com/embed/${id}` : '';
  } catch { return ''; }
}
