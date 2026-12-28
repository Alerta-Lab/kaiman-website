/** Customer-facing plans from the public Kaiman Studio pricing. */
export const plans = [
	{
		id: 'start',
		monthlyUsd: 49,
		credits: 4900,
		seats: 1,
		storageGb: 1,
		brands: 1,
	},
	{
		id: 'pro',
		monthlyUsd: 99,
		credits: 9900,
		seats: 3,
		storageGb: 3,
		brands: 3,
	},
	{
		id: 'scale',
		monthlyUsd: 199,
		credits: 19900,
		seats: 5,
		storageGb: 5,
		brands: 5,
	},
] as const;

export type PlanId = (typeof plans)[number]['id'] | 'enterprise';

export type Plan = (typeof plans)[number];
export type BillingCycle = 'monthly' | 'annual';

/** Annual billing is paid upfront; the 10% bonus applies to each month's allowance. */
export function planTerms(plan: Plan, cycle: BillingCycle = 'monthly') {
	return {
		priceUsd: plan.monthlyUsd * (cycle === 'annual' ? 12 : 1),
		creditsPerMonth: cycle === 'annual' ? Math.round(plan.credits * 110 / 100) : plan.credits,
	};
}

/** One-time credit packs from the platform billing catalog. */
export const creditPacks = [
	{ id: 'xs', credits: 1500, usd: 19.99 },
	{ id: 's', credits: 4000, usd: 49.99 },
	{ id: 'm', credits: 7500, usd: 89.99 },
	{ id: 'l', credits: 15000, usd: 169.99 },
	{ id: 'xl', credits: 38000, usd: 399.99 },
] as const;

/** Monthly extra storage add-ons. Included plan storage stays 1 / 3 / 5 GB. */
export const storageAddons = [
	{ id: '10', gb: 10, monthlyUsd: 9.99 },
	{ id: '50', gb: 50, monthlyUsd: 29.99 },
	{ id: '200', gb: 200, monthlyUsd: 79.99 },
	{ id: '500', gb: 500, monthlyUsd: 149.99 },
] as const;

/**
 * Approximate weights for the monthly piece estimator (1 slider step = 1 billed unit).
 * Source: app.kaimanstudio.ai rates as of 2026-12-27.
 * Image: 16 credits.
 * Video: 252 credits per 5-second video.
 * Script: approximately 16 credits.
 * Audio: approximately 22 credits per minute.
 */
export const pieceCredits = {
	image: 16,
	video: 252,
	script: 16,
	creditsPerAudioMinute: 22,
} as const;

export const signupUrl = 'https://app.kaimanstudio.ai/auth/register';
export const loginUrl = 'https://app.kaimanstudio.ai/auth/login';
export const instagramUrl = 'https://www.instagram.com/kaimanstudioai';
export const alertaUrl = 'https://wearealerta.com/';

export function creditUnitUsd(monthlyUsd: number, credits: number): number {
	return monthlyUsd / credits;
}

export function formatUsd(value: number): string {
	const cents = Math.round(value * 100) % 100 !== 0;
	const tiny = value > 0 && value < 1;
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
		minimumFractionDigits: tiny ? 2 : cents ? 2 : 0,
		maximumFractionDigits: tiny ? 4 : cents ? 2 : 0,
	}).format(value);
}

export function recommendPlan(credits: number, cycle: BillingCycle = 'monthly'): PlanId {
	const match = plans.find((plan) => credits <= planTerms(plan, cycle).creditsPerMonth);
	return match?.id ?? 'enterprise';
}
