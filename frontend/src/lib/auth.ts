export function saveToken(token:string){ localStorage.setItem('pft_token', token); }
export function getToken(){ return localStorage.getItem('pft_token'); }
export function clearToken(){ localStorage.removeItem('pft_token'); }
