import { describe, expect, it } from 'vitest';
import { creditPacks, creditUnitUsd, pieceCredits, plans, planTerms, recommendPlan, storageAddons } from './plans';

describe('public subscription catalog', () => {
	it('quotes the confirmed annual payment and monthly allowance without a price discount', () => {
		expect(plans.map(plan => planTerms(plan, 'annual'))).toEqual([
			{ priceUsd: 588, creditsPerMonth: 5390 },
			{ priceUsd: 1188, creditsPerMonth: 10890 },
			{ priceUsd: 2388, creditsPerMonth: 21890 },
		]);
		expect(plans.map(plan => planTerms(plan))).toEqual([
			{ priceUsd: 49, creditsPerMonth: 4900 },
			{ priceUsd: 99, creditsPerMonth: 9900 },
			{ priceUsd: 199, creditsPerMonth: 19900 },
		]);
	});
	it.each([
		[4900, 'start'],
		[4901, 'pro'],
		[9900, 'pro'],
		[9901, 'scale'],
		[19900, 'scale'],
		[19901, 'enterprise'],
	] as const)('recommends %s monthly credits as %s', (credits, plan) => {
		expect(recommendPlan(credits)).toBe(plan);
	});
	it.each([
		[5390, 'start'],
		[5391, 'pro'],
		[10890, 'pro'],
		[10891, 'scale'],
		[21890, 'scale'],
		[21891, 'enterprise'],
	] as const)('recommends %s credits per month with annual billing as %s', (credits, plan) => {
		expect(recommendPlan(credits, 'annual')).toBe(plan);
	});
	it('keeps the existing seat, brand and storage allowances', () => {
		expect(plans.map(({ seats, brands, storageGb }) => ({ seats, brands, storageGb }))).toEqual([
			{ seats: 1, brands: 1, storageGb: 1 },
			{ seats: 3, brands: 3, storageGb: 3 },
			{ seats: 5, brands: 5, storageGb: 5 },
		]);
	});
	it('quotes the updated one-time packs at their existing dollar prices', () => {
		expect(creditPacks).toEqual([
			{ id: 'xs', credits: 1500, usd: 19.99 },
			{ id: 's', credits: 4000, usd: 49.99 },
			{ id: 'm', credits: 7500, usd: 89.99 },
			{ id: 'l', credits: 15000, usd: 169.99 },
			{ id: 'xl', credits: 38000, usd: 399.99 },
		]);
	});
	it('quotes monthly extra storage add-ons without changing included plan storage', () => {
		expect(storageAddons).toEqual([
			{ id: '10', gb: 10, monthlyUsd: 9.99 },
			{ id: '50', gb: 50, monthlyUsd: 29.99 },
			{ id: '200', gb: 200, monthlyUsd: 79.99 },
			{ id: '500', gb: 500, monthlyUsd: 149.99 },
		]);
	});
	it('estimates the initial four-tool workload as 3200 credits and recommends Starter', () => {
		expect(pieceCredits).toEqual({ image: 16, video: 252, script: 16, creditsPerAudioMinute: 22 });
		const credits = 10 * pieceCredits.image + 10 * pieceCredits.video + 5 * pieceCredits.script + 20 * pieceCredits.creditsPerAudioMinute;
		expect(credits).toBe(3200);
		expect(recommendPlan(credits)).toBe('start');
	});
	it('uses monthly equivalent spend to compare annual cost per credit', () => {
		const business = plans[2];
		expect(creditUnitUsd(business.monthlyUsd, planTerms(business, 'annual').creditsPerMonth)).toBeCloseTo(199 / 21890);
	});
});
