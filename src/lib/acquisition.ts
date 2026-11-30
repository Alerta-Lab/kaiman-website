const KEYS = ['utm_source','utm_medium','utm_campaign','utm_term','utm_content','utm_id','utm_source_platform','utm_creative_format','utm_marketing_tactic','gclid','fbclid','ttclid','gbraid','wbraid'] as const;
const STORE = 'kaiman.acquisition.v1';
type Acquisition = { campaign: Record<string,string>; capturedAt: number };
export function campaignForVisit(): Acquisition {
    let saved: Acquisition | undefined;
    try {
        const raw = JSON.parse(localStorage.getItem(STORE) || 'null');
        if (raw && typeof raw.capturedAt === 'number' && raw.campaign && typeof raw.campaign === 'object') {
            const campaign: Record<string,string> = {};
            for (const key of KEYS) {
                const value = raw.campaign[key];
                if (typeof value === 'string' && value.length <= 256 && !/[\x00-\x1f]/.test(value)) campaign[key] = value;
            }
            saved = { campaign, capturedAt: raw.capturedAt };
        }
    } catch { /* Optional storage. */ }
    const campaign: Record<string,string> = {};
    const query = new URLSearchParams(location.search);
    for (const key of KEYS) {
        const value = query.get(key)?.trim();
        if (value && value.length <= 256 && !/[\x00-\x1f]/.test(value)) campaign[key] = value;
    }
    const result = Object.keys(campaign).length ? { campaign, capturedAt: Date.now() } :
        saved && Number.isFinite(saved.capturedAt) && Date.now() - saved.capturedAt < 90*86400000 ? saved : { campaign: {}, capturedAt: Date.now() };
    try { localStorage.setItem(STORE, JSON.stringify(result)); } catch { /* No navigation dependency. */ }
    return result;
}
export function decorateSignup(anchor: HTMLAnchorElement): void {
    const url = new URL(anchor.href, location.href);
    if (url.origin !== 'https://app.kaimanstudio.ai' || url.pathname !== '/auth/register') return;
    for (const [key,value] of Object.entries(campaignForVisit().campaign))
        if (KEYS.includes(key as typeof KEYS[number]) && typeof value === 'string' && value.length <= 256 && !url.searchParams.has(key))
            url.searchParams.set(key,value);
    anchor.href = url.toString();
}
export function setupAcquisition(): void {
    campaignForVisit();
    const decorate = () => document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(decorateSignup);
    decorate();
    // Capture runs before React or existing plan handoff handlers. Preserves plan and Google linker.
    for (const eventName of ['click','auxclick','contextmenu']) document.addEventListener(eventName, (event) => {
        const anchor = event.target instanceof Element ? event.target.closest('a') : null;
        if (anchor instanceof HTMLAnchorElement) decorateSignup(anchor);
    }, true);
    // Dynamic React links are covered by the capture handlers above.
}
