import type { LandingCopy } from './es/landing';

export const landing = {
	meta: {
		title: 'Kaiman | AI Marketing for Your Business',
		description:
			'Kaiman is an artificial intelligence platform that learns about your business, understands your brand, and helps you create strategies, campaigns, images, videos, and more.',
	},
	nav: {
		product: 'Product',
		how: 'How it works',
		brand: 'Brand Understanding',
		plans: 'Plans',
		playbooks: 'Playbooks',
		faq: 'FAQ',
		blog: 'Blog',
		menu: 'About Kaiman',
		login: 'Log in',
		signup: 'Start your free trial',
		openMenu: 'Open menu',
		closeMenu: 'Close menu',
		language: 'Language',
		home: 'Home',
	},
	hero: {
		eyebrow: 'Small businesses. Big marketing.',
		title: 'Rather than learning AI, let AI learn from you.',
		subtitle:
			'Kaiman is an artificial intelligence platform that learns about your business, understands your brand, and uses that knowledge to help you create strategies, campaigns, images, videos, and much more.',
		support: 'All with your brand personality and knowledge of your business.',
		cta: 'Start your free trial',
		secondaryCta: 'See how it works',
	},
	demo: {
		label: 'Kaiman',
		cta: 'Watch demo',
		close: 'Close',
		title: 'Kaiman demo',
		play: 'Play',
		pause: 'Pause',
		go: 'Go',
		scroll: 'Scroll',
	},
	scroll: {
		hint: 'Scroll to fly in',
		scenes: [
			{
				label: 'Brand',
				eyebrow: 'Small businesses. Big marketing.',
				title: 'Rather than learning AI, let AI learn from you.',
				body: 'Kaiman learns about your business and uses that knowledge to help you create marketing with your brand personality.',
			},
			{
				label: 'Consistency',
				eyebrow: 'Brand Understanding',
				title: 'AI tools forget your brand after every generation.',
				body: 'Kaiman always generates for your brand.',
			},
			{
				label: 'Plan',
				eyebrow: 'From 49 USD',
				title: 'Better marketing should be within reach for your business.',
				body: 'Choose the plan that best fits your company’s needs.',
			},
		],
	},
	origin: {
		title: 'Marketing power for the entrepreneur.',
		paragraphs: [
			'For years we worked on marketing for large companies, with access to research, strategy, creativity, production, technology, and specialists.',
			'Then we met entrepreneurs, small businesses, and independent professionals who needed the same capabilities, designed for the reality of their businesses.',
			'Kaiman was born to put that power in their hands.',
		],
		closing: 'Smarter marketing, more accessible, and built around your business.',
	},
	consistency: {
		eyebrow: 'Product',
		pointsEyebrow: 'Brand details',
		secretEyebrow: 'Consistency',
		title: 'AI tools forget your brand after every generation. Kaiman always generates for your brand.',
		intro:
			'Every business needs to create marketing constantly. Today more than ever, small and mid-size companies especially need to do it to win customers.',
		body: 'Most people use artificial intelligence to create their posts. But with every new generation, their brand can lose consistency because the AI does not keep essential details present, such as:',
		points: [
			{ label: 'Colors', image: '/tools/1.png' },
			{ label: 'Typefaces', image: '/tools/2.png' },
			{ label: 'Communication tone', image: '/tools/3.png' },
			{ label: 'Visual style', image: '/tools/4.png' },
		],
		consequence:
			'Without those details, their content starts to look like everyone else’s and loses something fundamental: what makes their brand unique.',
		secretTitle: 'The big secret of marketing: brand consistency.',
		secretBody: 'A brand is built when people can recognize it again and again.',
		closing:
			'Kaiman keeps your brand personality in every generation so your business builds a consistent, recognizable, and ownable image without explaining it every time.',
		inconsistencyAlt: 'Example of advertising pieces with an inconsistent brand.',
		consistencyAlt: 'Example of advertising pieces with a consistent brand.',
	},
	brandUnderstanding: {
		eyebrow: 'Brand Understanding · Kaiman’s central pillar',
		title: 'Kaiman understands your business so it can work with you, like a partner.',
		intro:
			'Kaiman goes beyond remembering your logo, colors, or typefaces. It understands the business behind the brand: what you do, what you offer, who you speak to, how you communicate, and what makes your business different.',
		support:
			'That knowledge accompanies every project to help you create marketing that is relevant specifically for your business.',
		steps: [
			{
				title: 'Gets to know your business',
				body: 'Through a guided process, Kaiman learns about your services, your audience, your personality, your brand, and your goals.',
			},
			{
				title: 'Works with you',
				body: 'When you create a campaign, an image, a video, or any other communication piece, Kaiman uses what it knows about your business to help you develop a relevant and ownable result.',
			},
			{
				title: 'Learns with you',
				body: 'As you work, your decisions and preferences enrich what Kaiman understands about your business, turning it into a partner that is increasingly ready to work with you.',
				images: {
					left: [
						{
							src: '/audiences/sofia.png',
							alt: 'Brand piece made with Kaiman context',
						},
						{
							src: '/audiences/carlos.png',
							alt: 'Carlos brand piece made with Kaiman context',
						},
					],
					right: [
						{
							src: '/audiences/martinez.png',
							alt: 'Martinez profile with a coherent visual identity',
						},
					],
				},
			},
		],
		understandsLabel: 'Kaiman understands:',
		understands: [
			'Services',
			'Audiences',
			'Personality and tone',
			'Messages',
			'Logo',
			'Colors',
			'Typefaces',
			'Visual style',
			'Preferences',
			'What to avoid',
		],
	},
	audiences: {
		title: 'Kaiman, for every kind of small and mid-size business.',
		intro:
			'Not every business sells the same way. Kaiman understands those differences and gives them the tools to face their own marketing challenges.',
		cards: [
			{
				id: 'professionals',
				name: 'Martinez',
				title: 'Independent professionals',
				subtitle: 'Specialized services · Trust and reputation',
				lead: 'Your expertise is your product. Trust is what sells it.',
				body: 'Kaiman understands the services you offer, what makes them different, and the audiences that need them most. That knowledge helps you communicate your expertise clearly, build authority, and turn visibility into new business opportunities.',
				actions: [
					{
						title: 'Position',
						body: 'Organize and communicate your services clearly so potential clients understand what you do, what sets you apart, and why they should consider you.',
					},
					{
						title: 'Build authority',
						body: 'Turn your experience and knowledge into relevant content that shows what you know and strengthens trust in your brand.',
					},
					{
						title: 'Create visibility',
						body: 'Create content, images, videos, and campaigns to keep your brand present in front of the audiences you want to reach.',
					},
					{
						title: 'Make capture easier',
						body: 'Develop pages, messages, offers, and calls to action that make the path from discovering your brand to contacting you clearer.',
					},
				],
			},
			{
				id: 'products',
				name: 'Ana',
				title: 'Makers of their own products',
				subtitle: 'Products and launches · Demand building',
				lead: 'From having a product to building a brand.',
				body: 'Creating a good product is only the beginning. Kaiman helps you understand your market, define how to present your product, and turn that knowledge into the marketing you need to bring it to customers.',
				actions: [
					{
						title: 'Understand',
						body: 'Your product, your market, your competition, and the people most likely to buy it.',
					},
					{
						title: 'Plan',
						body: 'Define positioning, messages, audiences, channels, and a strategy to take it to market.',
					},
					{
						title: 'Create',
						body: 'Turn the strategy into images, videos, ads, content, product pages, and sales materials, all built around your brand.',
					},
					{
						title: 'Launch',
						body: 'Organize your content for Meta and TikTok. Scheduling posts on those networks is coming soon.',
					},
					{
						title: 'Learn',
						body: 'Use the results to understand what works and improve what you do next.',
					},
				],
			},
			{
				id: 'sellers',
				name: 'Carlos',
				title: 'Sellers and representatives',
				subtitle: 'Changing offer · Opportunity audiences',
				lead: 'The next opportunity can appear at any moment. Your marketing should be there too.',
				body: 'When what you sell changes constantly, your marketing needs to respond at the same speed. Kaiman understands your offer, your audiences, and your business to help you keep a constant presence and turn every new opportunity into relevant communication.',
				actions: [
					{
						title: 'Stay present',
						body: 'Keep active communication that builds recognition and keeps you visible even when you do not have a specific offer to promote.',
					},
					{
						title: 'React fast',
						body: 'Turn new properties, products, services, or opportunities into content, pages, videos, ads, and sales materials ready for market.',
					},
					{
						title: 'Find the audience',
						body: 'Adapt messages and pieces to the people most likely to care about each offer, without communicating everything the same way to everyone.',
					},
					{
						title: 'Multiply the opportunity',
						body: 'Take each offer to different formats and channels to expand reach and increase the chance of finding the right customer.',
					},
				],
			},
			{
				id: 'creators',
				name: 'Sofia',
				title: 'Creators, coaches, and educators',
				subtitle: 'Knowledge as product · Audience development',
				lead: 'Your audience can be anywhere. Your message needs to reach them.',
				body: 'When your knowledge, experience, or point of view is part of what you sell, you need to turn it into a brand that can grow. Kaiman understands your voice, your topics, your audience, and what you want to build so you can transform your ideas into content, products, and business opportunities.',
				actions: [
					{
						title: 'Define your voice',
						body: 'Turn your experience, personality, and point of view into a recognizable communication style that sets you apart in your category.',
					},
					{
						title: 'Grow an audience',
						body: 'Transform your ideas into relevant, consistent content to attract people interested in what you know and keep a relationship with them.',
					},
					{
						title: 'Turn knowledge into product',
						body: 'Organize what you know to develop courses, workshops, programs, guides, events, services, and other ways to turn your experience into an offer.',
					},
					{
						title: 'Multiply your reach',
						body: 'Adapt your ideas to different formats and channels —content, video, email, social, pages, and campaigns— to grow your presence without starting from zero every time.',
					},
				],
			},
		],
	},
	platform: {
		title: 'A full marketing team in one platform.',
		intro:
			'Kaiman was created to help small and mid-size businesses do better marketing, more efficiently.',
		body: 'That is why it brings strategy, creativity, production, and distribution together in one platform, without requiring you to become an expert in every tool.',
		closing:
			'And because everything starts from the same understanding of your business, you can move from a need to a strategy, from a strategy to a piece, and from a piece to a campaign without starting from zero every time.',
		items: [
			{
				title: 'Strategy',
				body: 'Understand your audience, find opportunities, and develop plans to reach your goals.',
			},
			{
				title: 'Content and creativity',
				body: 'Develop concepts, messages, images, videos, and content with your brand personality.',
			},
			{
				title: 'Digital presence',
				body: 'Keep brand images and files in the Media Library and reuse them in your pieces.',
			},
			{
				title: 'Distribution',
				body: 'Organize your content for the channels where you need to be. Scheduling on Meta and TikTok is coming soon.',
			},
			{
				title: 'Analysis and learning',
				body: 'Understand what is working and use that knowledge to improve what you do next.',
			},
		],
	},
	efficiency: {
		title: 'More marketing capacity with less complexity, time, and effort.',
		intro:
			'Doing better marketing should not mean adding more tools, more processes, and more things to learn.',
		body: 'Kaiman brings the capabilities you need around one shared understanding of your business so you can spend less time managing marketing and more time growing your company.',
		items: [
			{
				title: 'Less complexity',
				body: 'Strategy, creativity, production, and distribution work together, without constantly jumping between disconnected platforms and processes.',
			},
			{
				title: 'Less time',
				body: 'Kaiman already knows your business and brand, so you can move from one task to the next without explaining again who you are, what you do, or how you want to communicate.',
			},
			{
				title: 'Less effort',
				body: 'You do not need to learn every new artificial intelligence tool to benefit from what it can do for your business.',
			},
			{
				title: 'Less fragmented cost',
				body: 'One platform integrates marketing capabilities that would otherwise require different tools, services, and resources.',
			},
			{
				title: 'More capacity',
				body: 'Do more of the marketing your company needs with a platform designed to work around your business.',
			},
		],
	},
	salsana: {
		title: 'Same brand, several pieces',
		body: 'Salsana is an example of pieces made from one context: product, color, and tone repeat across image and video.',
		imageAlt: 'Salsana graphic piece',
		sweetAlt: 'Salsana graphic piece, sweet line',
		videoAlt: 'Salsana video',
		generate: 'Generate',
		fullscreen: 'View larger',
		close: 'Close',
		tools: {
			image: 'Image generator',
			video: 'AI video',
		},
	},
	tour: {
		title: 'Product walkthrough',
		body: 'Three moments in the Kaiman flow: the brand it already understands, requesting a piece, and the result ready to use.',
		slots: [
			{
				title: 'Brand profile',
				note: 'Colors, typography, tone, and references stay saved so every piece starts from the same context.',
			},
			{
				title: 'Requesting a piece',
				note: 'You ask for an image or video with the brand already loaded; the request inherits what Kaiman knows about your business.',
			},
			{
				title: 'Finished piece',
				note: 'You get a result aligned with your identity, ready to review, adjust, and publish.',
			},
		],
	},
	finder: {
		billingLabel: 'Compare billing',
		monthly: 'Monthly',
		annual: 'Annual (+10% credits/month)',
		billingNote: 'Annual billing is paid upfront and adds 10% more credits each month. Confirm the billing cycle on the platform.',
		perYear: 'per year',
		title: 'How many pieces do you need each month?',
		intro:
			'Enter images, video clips, scripts, and audio minutes. The result is an approximate estimate of credits and of the plan that could cover that volume.',
		disclaimer:
			'This estimate is approximate and can vary by tool, the real length of each piece, and current prices on the platform.',
		image: 'Images',
		video: 'Video',
		script: 'Scripts',
		audio: 'Audio',
		minutes: 'minutes',
		clips: 'clips (5 s)',
		decrease: 'Decrease',
		increase: 'Increase',
		videoLength: 'Reference video length',
		short: '4 seconds',
		medium: '8 seconds',
		empty: 'Enter at least one piece to see a plan.',
		error: 'Use whole numbers between 0 and 500.',
		creditsLabel: 'Estimated credits per month (approximate)',
		planLabel: 'Reference plan for this volume',
		unitLabel: 'Reference cost per credit on that plan',
		enterprise:
			'This volume exceeds the {credits} credits of the Business plan. Enterprise is built to fit.',
		perMonth: 'per month',
		cta: 'Get this plan',
	},
	plans: {
		annualOffer: 'Annual: {price}/year · {credits} credits/month',
		annualDetails: 'Annual billing is paid upfront: the same monthly price × 12 and 10% more credits each month. Confirm the billing cycle on the platform.',
		expirationNote:
			'Monthly plan credits renew each billing cycle and do not roll over. Purchased credit packs and free trial credits (300 credits, 14 days) never expire.',
		packsTitle: 'Credit top-up packs (never expire)',
		packsNote: 'Buy extra credits when you need them. These packs never expire.',
		packNames: {
			xs: 'Boost XS',
			s: 'Boost S',
			m: 'Boost M',
			l: 'Boost L',
			xl: 'Boost XL',
		},
		storageAddonsTitle: 'Monthly extra storage add-ons',
		storageAddonsNote: 'Included storage stays 1 GB, 3 GB, or 5 GB by plan.',
		storageAddonUnit: 'GB',
		perMonthShort: '/mo',
		title: 'Better marketing should be within reach for your business.',
		intro:
			'Choose the plan that best fits your company’s needs. Every Kaiman plan starts from the same Brand Understanding and gives you access to marketing capabilities designed to help you work better and more efficiently.',
		perMonth: '/month',
		credits: 'credits',
		creditsTip: 'Number of credits included in the plan.',
		seat: 'seat',
		seats: 'seats',
		seatsTip: 'Number of people who can access the account and work in it.',
		storage: 'GB storage',
		storageTip: 'Space available to store files and resources.',
		brand: 'brand',
		brands: 'brands',
		brandsTip: 'Number of brands you can manage in your account.',
		perCredit: 'per credit',
		cta: 'Register now',
		popular: 'Most popular',
		custom: 'Custom',
		enterpriseCta: 'Book a call',
		names: {
			start: 'Starter',
			pro: 'Pro',
			scale: 'Business',
			enterprise: 'Enterprise',
		},
		taglines: {
			start: 'For individuals getting started with AI-powered marketing.',
			pro: 'For growing teams ready to go further.',
			scale: 'For teams that need scale, collaboration, and visibility.',
			enterprise: 'For organizations with complex needs.',
		},
		blurbs: {
			start: 'Best for solopreneurs looking to work smarter with AI.',
			pro: 'Best for freelancers or lean marketing teams managing one or more brands.',
			scale: 'Best for established teams and organizations coordinating marketing efforts.',
			enterprise:
				'Custom pricing and allowance for organizations that need credits, seats, or brands beyond these three plans, or an AI marketing solution tailored to their organization.',
		},
	},
	playbooks: {
		title: 'You do not need to know where to start. Kaiman does.',
		eyebrow: 'Playbooks',
		intro: 'Sometimes you know what your business needs, but not every step to get there.',
		body: 'Kaiman Playbooks turn common marketing goals into guided processes that help you move step by step, using the capabilities you need at the right moment.',
		items: [
			{
				title: 'I want to launch a product',
				body: 'Define the audience, develop the positioning, create campaign messages and pieces, and prepare the launch.',
			},
			{
				title: 'I need more clients',
				body: 'Identify opportunities, define who you want to reach, and develop content and campaigns to create interest in your services.',
			},
			{
				title: 'I want to improve my social presence',
				body: 'Define what to communicate, develop content for your channels, and create a calendar to keep a consistent presence.',
			},
			{
				title: 'I need to promote something',
				body: 'Turn an offer, event, or promotion into a campaign with messages, content, and pieces adapted to the channels where you want to communicate it.',
			},
			{
				title: 'I want to build my professional brand',
				body: 'Define your positioning, organize your communication themes, and turn your experience into content that builds authority and recognition.',
			},
		],
	},
	blog: {
		eyebrow: 'Blog',
		title: 'Latest published articles',
		body: 'Short reads on product, brand, and artificial intelligence applied to your business marketing.',
		cta: 'Browse all articles',
		read: 'Read',
		empty: 'No published articles yet.',
	},
	faq: {
		title: 'Frequently asked questions',
		lead: 'Answers about the product, plans, and how Kaiman works with your business.',
		items: [
			{
				q: 'Do I need to know marketing to use Kaiman?',
				a: 'No. Kaiman is designed to help you do better marketing without becoming an expert. It helps you understand what you need to do and accompanies you from strategy through creation and distribution.',
			},
			{
				q: 'Do I need to know how to use artificial intelligence tools?',
				a: 'No. Kaiman integrates artificial intelligence into its capabilities so you can benefit without learning different platforms, prompts, or tools.',
			},
			{
				q: 'How does Kaiman learn about my business and brand?',
				a: 'At the start, Kaiman guides you through a process to understand your business, services or products, audiences, personality, and brand elements. That knowledge becomes the base it uses to work with you.',
			},
			{
				q: 'Does Kaiman work in Spanish?',
				a: 'Yes. You can use Kaiman Studio and this site in Spanish. There is also an English version.',
			},
			{
				q: 'How do credits work?',
				a: "Credits are the platform's unit of use. An image uses 16 credits and a 5-second video uses 252. One minute of voice uses about 22 and a script about 16. Exact usage depends on the tool and the options you choose, and you always see it before generating. Monthly plan credits renew each billing cycle and do not roll over. Purchased credit packs and free trial credits (300 credits, 14 days) never expire.",
			},
			{
				q: 'Can I manage more than one brand or business from my account?',
				a: 'Yes, depending on the plan. Starter includes 1 brand. Pro includes up to 3 brands. Business includes up to 5 brands. Enterprise is defined to fit.',
			},
			{
				q: 'What does the free trial include?',
				a: 'The free trial includes 14 days and 300 credits to explore Kaiman’s features and create content for your business. Trial credits never expire.',
			},
			{
				q: 'Can I connect my social networks to Kaiman?',
				a: 'Scheduling posts on Meta and TikTok is coming soon. You can already create the content in Kaiman and publish it from those networks.',
			},
		],
	},
	final: {
		title: 'Your business already has a lot to teach Kaiman.',
		body: 'Start by telling it who you are, what you do, and what you want to achieve. Kaiman will use that knowledge to help you do better marketing, more efficiently.',
		cta: 'Start your free trial',
		alertaCta: 'About Alerta',
		imageAlt: 'Placeholder for closing image',
		lines: [
			'You do not need to know marketing.',
			'You do not need to learn artificial intelligence.',
			'You only need to know your business.',
		],
	},
	footer: {
		rights: 'All rights reserved.',
		product: 'Product',
		resources: 'Resources',
		legal: 'Legal',
		how: 'How it works',
		brand: 'Brand Understanding',
		plans: 'Plans',
		faq: 'FAQ',
		playbooks: 'Playbooks',
		help: 'Help',
		privacy: 'Privacy policy',
		terms: 'Terms of service',
		contact: 'Contact',
		alerta: 'Alerta',
		instagram: 'Instagram',
		email: 'info@kaimanstudio.ai',
		phone: '+1 (586) 202-4830',
		studio: 'Kaiman Studio',
		lead: 'Better marketing, built around your business.',
		cta: 'Start your free trial',
		backTop: 'Back to top',
	},
	chat: {
		open: 'Open support chat',
		close: 'Close chat',
		title: 'Kaiman assistant',
		subtitle: 'Questions about Kaiman Studio',
		placeholder: 'Type your message…',
		send: 'Send',
		sending: 'Sending…',
		newChat: 'New conversation',
		empty: 'Ask anything you need to know about Kaiman Studio.',
		errorGeneric: 'Could not send the message. Try again.',
		errorInvalid: 'Check your message and try again.',
		errorRate: 'Too many requests. Wait a moment.',
		errorUnavailable: 'Chat is unavailable right now.',
		errorTimeout: 'The reply took too long. Try again.',
		sources: 'References',
		you: 'You',
		assistant: 'Assistant',
	},
	privacy: {
		title: 'Privacy policy',
		description:
			'How Kaiman Studio and this site handle personal data, cookies, analytics, and contact rights.',
		updated: 'Last updated: November 16, 2026',
		intro:
			'This policy explains how Alerta (“we”) handles personal information when you visit kaimanstudio.ai, use materials related to Kaiman Studio, or contact us. The product with user accounts is provided at app.kaimanstudio.ai; additional notices may apply there when you create or use an account.',
		sections: [
			{
				heading: '1. Who we are',
				paragraphs: [
					'Kaiman Studio is an AI marketing software product operated in connection with Alerta. Contact: info@kaimanstudio.ai · +1 (586) 202-4830.',
					'Sites covered by this policy: the public site kaimanstudio.ai (landing, blog, and informational pages) and, where we receive or process data to or from the product, app.kaimanstudio.ai.',
				],
			},
			{
				heading: '2. What data we may process',
				paragraphs: ['Depending on how you use our services, we may process:'],
				bullets: [
					'Browsing and device data: IP address, browser type, pages viewed, referrer, language, and similar technical data.',
					'Contact or support data: name, email, and message content you send us (form, email, or site assistance chat, if enabled).',
					'Account and product usage data (in the app): account identifiers, preferences, brands or content you upload, and usage logs needed to provide the service, bill credits, and support you.',
					'Payment data: processed by payment providers; we do not store full card numbers on this marketing site.',
				],
			},
			{
				heading: '3. How we use data',
				paragraphs: ['We use information to:'],
				bullets: [
					'Operate, maintain, and improve the site and Kaiman Studio.',
					'Respond to inquiries and provide support.',
					'Measure site audience and performance (for example with Google Analytics 4) and measure or optimize advertising campaigns (for example Google Ads / Google tag) when configured in the published environment.',
					'Meet legal obligations, prevent abuse, and protect service security.',
					'Manage trials, subscriptions, credits, and billing on the platform.',
				],
			},
			{
				heading: '4. Cookies, tags, and similar technologies',
				paragraphs: [
					'This site may use cookies or equivalent technologies needed for technical operation, and Google measurement or advertising tags (for example Google Analytics, Google Ads, or Google Tag Manager identifiers) when they are active in the published environment.',
					'You can control cookies in your browser settings. Blocking certain cookies may affect measurement or platform features.',
				],
			},
			{
				heading: '5. Legal bases and retention',
				paragraphs: [
					'We process data to provide the requested service, based on our contractual or pre-contractual relationship with you, our legitimate interest in operating and improving the product and site, legal obligations, or your consent when required by law (for example for certain cookie uses or communications).',
					'We keep information as long as needed for the purposes described, for legal or accounting requirements, or while you keep an active account, unless law allows or requires a different period.',
				],
			},
			{
				heading: '6. Processors and transfers',
				paragraphs: [
					'We may use providers that process data on our behalf (hosting, analytics, email, payments, AI infrastructure, or other technical services). We require appropriate safeguards for the type of service.',
					'If personal data is transferred internationally, we apply safeguards required under applicable law and our contracts with those providers.',
				],
			},
			{
				heading: '7. AI-generated content',
				paragraphs: [
					'Kaiman Studio may generate or transform text, images, audio, video, or other materials from instructions and assets you provide. You are responsible for what you input and how you use outputs. Do not use the service to process third-party personal data without a legal basis, or for unlawful content.',
				],
			},
			{
				heading: '8. Your rights',
				paragraphs: [
					'Depending on applicable law, you may request access, correction, update, deletion, restriction or objection to processing, and portability where available. You may also withdraw consent when processing is based on consent.',
					'To exercise rights or ask a privacy question, write to info@kaimanstudio.ai. We may ask for reasonable information to verify your identity. If the request concerns account data in the app, say so we can locate it.',
				],
			},
			{
				heading: '9. Children',
				paragraphs: [
					'Kaiman Studio and this site are intended for professionals and businesses. They are not directed to anyone under 18. If you believe a minor has provided us data, contact us so we can review.',
				],
			},
			{
				heading: '10. Changes',
				paragraphs: [
					'We may update this policy. The “Last updated” date shows the current version. For material changes, we may provide notice on the site or by other reasonable means.',
				],
			},
		],
		contactHeading: '11. Contact',
		contactBody:
			'Privacy and personal data: info@kaimanstudio.ai. Phone: +1 (586) 202-4830.',
	},
	terms: {
		title: 'Terms of service',
		description:
			'Terms of use for kaimanstudio.ai and the Kaiman Studio service, including the 14-day free trial.',
		updated: 'Last updated: November 16, 2026',
		intro:
			'These terms govern use of the public site kaimanstudio.ai and, where applicable, access to Kaiman Studio at app.kaimanstudio.ai. By using the site or creating an account, you agree to these terms. If you do not agree, do not use the service.',
		sections: [
			{
				heading: '1. The service',
				paragraphs: [
					'Kaiman Studio is a software platform that helps create and organize marketing materials with AI tools, aimed at brands and teams. The kaimanstudio.ai site describes the product, plans, and related content (including the blog).',
					'Features, plans, credits, and prices published on the site are informational and may change. Signup, purchase, and payment are completed on the platform or through channels we indicate.',
				],
			},
			{
				heading: '2. Account and eligibility',
				paragraphs: [
					'To use the app you must register with accurate information and keep your credentials confidential. You are responsible for activity under your account.',
					'The service is intended for professional or business use. You must have legal capacity to accept these terms.',
				],
			},
			{
				heading: '3. Free trial',
				paragraphs: [
					'We offer a 14-day free trial to create an account and review the product. Credits, limits, or features included in the trial are confirmed at registration or in the product interface.',
					'We may modify, suspend, or withdraw the trial, or refuse it in cases of abuse, fraud, or breach. When the trial ends, paid access or suspension of paid features follows the plan you choose and the platform rules.',
				],
			},
			{
				heading: '4. Plans, credits, and payments',
				paragraphs: [
					'Plans (for example Starter, Pro, Business, or Enterprise) describe brand seats, seats, or other limits as published. Credits are the unit of use for generation tools or other quota-consuming features.',
					'Prices, taxes, billing cycles, and payment methods appear in the platform checkout flow. Unless law or a written offer says otherwise, charges for started periods or consumed credits are non-refundable.',
				],
			},
			{
				heading: '5. Acceptable use',
				paragraphs: ['You agree not to:'],
				bullets: [
					'Use the service unlawfully, deceptively, or in ways that infringe third-party rights (including intellectual property and privacy).',
					'Attempt unauthorized access to systems, accounts, or others’ data, or interfere with security or availability of the service.',
					'Abuse the trial, create mass accounts, or circumvent credit or plan limits.',
					'Upload malware or content that violates the law.',
				],
			},
			{
				heading: '6. Content and intellectual property',
				paragraphs: [
					'You retain rights in materials you submit to Kaiman (brands, text, images, and so on), and you grant us a limited license to process them only as needed to provide the service.',
					'Kaiman, Kaiman Studio, the brand, software, and site materials are owned by Alerta or its licensors. No license is granted except as needed to use the service under these terms.',
					'AI outputs may not be unique. You are responsible for reviewing, editing, and deciding public use of those outputs, and for obtaining permissions when required.',
				],
			},
			{
				heading: '7. Third-party services and AI',
				paragraphs: [
					'The service may rely on cloud, AI model, analytics, advertising, or payment providers. Their availability and policies may affect specific features.',
					'AI outputs may contain errors or omissions. They do not replace professional advice (legal, medical, financial, or otherwise).',
				],
			},
			{
				heading: '8. Availability and changes',
				paragraphs: [
					'We work to keep the site and platform available, but we do not guarantee uninterrupted or error-free operation. We may change features, limits, or these terms; material changes will appear on this page or in the app.',
				],
			},
			{
				heading: '9. Suspension and termination',
				paragraphs: [
					'You may stop using the service and, where the platform allows, close your account. We may suspend or end access if you breach these terms, if there is a security or fraud risk, or if required by law.',
				],
			},
			{
				heading: '10. Limitation of liability',
				paragraphs: [
					'To the extent permitted by applicable law, the site and Kaiman Studio are provided “as is” and “as available.” We are not liable for indirect damages, lost profits, data loss, or business interruption arising from use or inability to use the service, except for willful misconduct or where liability cannot be limited by law.',
					'Our aggregate liability related to the service is limited, to the extent permitted, to amounts you paid for Kaiman Studio in the three (3) months before the claim arose, or to zero if you used only the free trial with no payment.',
				],
			},
			{
				heading: '11. Governing law',
				paragraphs: [
					'Unless mandatory law provides otherwise, these terms are interpreted under the laws applicable in the State of New York, United States, without affecting non-waivable rights you may have in your place of residence.',
				],
			},
		],
		contactHeading: '12. Contact',
		contactBody:
			'Questions about these terms or contracting: info@kaimanstudio.ai · +1 (586) 202-4830. Platform: app.kaimanstudio.ai.',
	},
	notFound: {
		title: 'This page is not here',
		body: 'The link does not match a section of this landing.',
		cta: 'Back to home',
	},
} satisfies LandingCopy;
