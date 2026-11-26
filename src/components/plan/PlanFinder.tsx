import { AudioLines, Clapperboard, Globe, Image, Presentation, ScrollText } from 'lucide-react';
import { useId, useMemo, useState, type ReactNode } from 'react';
import type { LandingCopy } from '../../i18n/locales/es/landing';
import { signupUrlForPlan, writePlanCookie } from '../../lib/plan-handoff';
import { creditUnitUsd, formatUsd, pieceCredits, plans, planTerms, recommendPlan, type BillingCycle } from '../../lib/plans';

type PlanFinderProps = {
	copy: LandingCopy['finder'];
	planNames: LandingCopy['plans']['names'];
};

const limits = {
	image: 80,
	video: 60,
	script: 80,
	audioMinutes: 120,
	presentation: 80,
	website: 12,
};

function Slider({
	id,
	label,
	value,
	max,
	onChange,
	icon,
	unit,
}: {
	id: string;
	label: string;
	value: number;
	max: number;
	onChange: (value: number) => void;
	icon: ReactNode;
	unit?: string;
}) {
	const percent = (value / max) * 100;

	return (
		<label className="flex flex-col gap-3" htmlFor={id}>
			<span className="flex items-center justify-between gap-3 font-display text-sm font-semibold text-white">
				<span className="inline-flex items-center gap-2">
					{icon}
					{label}
				</span>
				<span className="inline-flex items-baseline gap-1.5 text-primary-300">
					<span>{value}</span>
					{unit ? <span className="text-xs font-semibold text-neutral-400">{unit}</span> : null}
				</span>
			</span>
			<input
				id={id}
				className="piece-slider w-full"
				type="range"
				min={0}
				max={max}
				step={1}
				value={value}
				aria-valuemin={0}
				aria-valuemax={max}
				aria-valuenow={value}
				onChange={(event) => onChange(Number(event.target.value))}
				style={{
					background: `linear-gradient(90deg, #6B48E9 ${percent}%, #313131 ${percent}%)`,
				}}
			/>
		</label>
	);
}

export function PlanFinder({ copy, planNames }: PlanFinderProps) {
	const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
	const billingId = useId();
	const maxPlanCredits = Math.max(...plans.map((plan) => planTerms(plan, billingCycle).creditsPerMonth));
	const [image, setImage] = useState(10);
	const [video, setVideo] = useState(10);
	const [script, setScript] = useState(5);
	const [audioMinutes, setAudioMinutes] = useState(20);
	const [presentation, setPresentation] = useState(10);
	const [website, setWebsite] = useState(4);

	const credits =
		image * pieceCredits.image +
		video * pieceCredits.video +
		script * pieceCredits.script +
		audioMinutes * pieceCredits.creditsPerAudioMinute +
		presentation * pieceCredits.presentation +
		website * pieceCredits.website;
	const planId = recommendPlan(credits, billingCycle);
	const plan = plans.find((item) => item.id === planId);
	const href = signupUrlForPlan(planId);

	const result = useMemo(() => {
		if (planId === 'enterprise') {
			return { name: planNames.enterprise, price: null as string | null, unit: null as string | null };
		}
		if (!plan) return null;
		return {
			name: planNames[plan.id],
			price: formatUsd(planTerms(plan, billingCycle).priceUsd),
			unit: formatUsd(creditUnitUsd(plan.monthlyUsd, planTerms(plan, billingCycle).creditsPerMonth)),
		};
	}, [plan, planId, planNames, billingCycle]);

	return (
		<div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
			<fieldset className="min-w-0 lg:col-span-2">
				<legend className="mb-3 font-display text-sm font-semibold text-white">{copy.billingLabel}</legend>
				<div className="flex flex-wrap gap-3">
					{(['monthly', 'annual'] as const).map(cycle => (
						<label key={cycle} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-primary-300 px-4 text-sm font-semibold text-white has-[:checked]:bg-primary">
							<input type="radio" name={billingId} value={cycle} checked={billingCycle === cycle} onChange={() => setBillingCycle(cycle)} className="size-4 accent-primary" />
							{copy[cycle]}
						</label>
					))}
				</div>
				<p className="mt-3 text-sm text-neutral-300">{copy.billingNote}</p>
			</fieldset>
			<div className="flex flex-col gap-8 rounded-2xl bg-gradient-to-br from-ink-200 to-ink-100 p-6">
				<Slider
					id="pieces-image"
					label={copy.image}
					value={image}
					max={limits.image}
					onChange={setImage}
					icon={<Image size={16} className="text-feature-image" aria-hidden="true" />}
				/>
				<Slider
					id="pieces-video"
					label={copy.video}
					value={video}
					max={limits.video}
					onChange={setVideo}
					unit={copy.clips}
					icon={<Clapperboard size={16} className="text-feature-video" aria-hidden="true" />}
				/>
				<Slider
					id="pieces-script"
					label={copy.script}
					value={script}
					max={limits.script}
					onChange={setScript}
					icon={<ScrollText size={16} className="text-feature-script" aria-hidden="true" />}
				/>
				<Slider
					id="pieces-audio"
					label={copy.audio}
					value={audioMinutes}
					max={limits.audioMinutes}
					onChange={setAudioMinutes}
					unit={copy.minutes}
					icon={<AudioLines size={16} className="text-feature-audio" aria-hidden="true" />}
				/>
				<Slider
					id="pieces-presentation"
					label={copy.presentation}
					value={presentation}
					max={limits.presentation}
					onChange={setPresentation}
					unit={copy.slides}
					icon={<Presentation size={16} className="text-feature-presentation" aria-hidden="true" />}
				/>
				<Slider
					id="pieces-website"
					label={copy.website}
					value={website}
					max={limits.website}
					onChange={setWebsite}
					icon={<Globe size={16} className="text-primary-300" aria-hidden="true" />}
				/>
			</div>

			<div className="flex flex-col justify-between gap-6 rounded-2xl bg-gradient-to-b from-primary-800 to-ink-200 p-6" aria-live="polite">
				{result ? (
					<div className="flex flex-col gap-2">
						<p className="text-sm text-primary-200">{copy.planLabel}</p>
						<p className="font-display text-4xl font-semibold text-white">{result.name}</p>
						{result.price ? (
							<p className="text-lg text-white">
								{result.price} {billingCycle === 'annual' ? copy.perYear : copy.perMonth}
							</p>
						) : (
							<p className="text-base text-pretty text-neutral-200">{copy.enterprise.replace('{credits}', maxPlanCredits.toLocaleString('en-US'))}</p>
						)}
						<p className="mt-4 text-sm text-neutral-300">{copy.creditsLabel}</p>
						<p className="font-display text-3xl font-semibold">{credits.toLocaleString('en-US')}</p>
						{result.unit ? (
							<p className="text-sm text-neutral-300">
								{copy.unitLabel}: {result.unit}
							</p>
						) : null}
					</div>
				) : null}
				<a
					href={href}
					data-plan={planId}
					onClick={() => writePlanCookie(planId)}
					className="inline-flex items-center justify-center rounded-lg bg-white px-3 py-2 font-display text-base font-semibold text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98]"
				>
					{copy.cta}
				</a>
			</div>
		</div>
	);
}
