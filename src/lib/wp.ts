/**
 * Fetch från WordPress REST API med cache-busting headers.
 * Oderland cachar annars REST-svar och Netlify-bygget får gammal data.
 */
export const wpFetch = (url: string) =>
  fetch(url, { headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' } });
