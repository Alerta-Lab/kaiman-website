import { describe, expect, it } from 'vitest';
import { creditUnitUsd, plans, planTerms, recommendPlan } from './plans';

describe('public subscription catalog', () => {
	it('quotes the confirmed annual payment and monthly allowance without a price discount', () => {
		expect(plans.map(plan => planTerms(plan, 'annual'))).toEqual([
			{ priceUsd: 588, creditsPerMonth: 550 },
			{ priceUsd: 1188, creditsPerMonth: 1650 },
			{ priceUsd: 2388, creditsPerMonth: 3630 },
		]);
		expect(plans.map(plan => planTerms(plan))).toEqual([
			{ priceUsd: 49, creditsPerMonth: 500 },
			{ priceUsd: 99, creditsPerMonth: 1500 },
			{ priceUsd: 199, creditsPerMonth: 3300 },
		]);
	});
	it('recommends plans against the monthly allowance for the selected billing cycle', () => {
		expect(recommendPlan(501)).toBe('pro');
		expect(recommendPlan(550, 'annual')).toBe('start');
		expect(recommendPlan(551, 'annual')).toBe('pro');
		expect(recommendPlan(1650, 'annual')).toBe('pro');
		expect(recommendPlan(1651, 'annual')).toBe('scale');
		expect(recommendPlan(3301)).toBe('enterprise');
		expect(recommendPlan(3630, 'annual')).toBe('scale');
		expect(recommendPlan(3631, 'annual')).toBe('enterprise');
	});
	it('uses monthly equivalent spend to compare annual cost per credit', () => {
		const business = plans[2];
		expect(creditUnitUsd(business.monthlyUsd, planTerms(business, 'annual').creditsPerMonth)).toBeCloseTo(199 / 3630);
	});
});
