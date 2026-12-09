import { alertaUrl } from './plans';
import { officialSocialProfiles } from './social-profiles';

export function organizationSchema(origin: string) {
	const url = new URL('/', origin).toString();
	return {
		'@type': 'Organization',
		'@id': `${url}#organization`,
		name: 'Kaiman Studio',
		url,
		logo: new URL('/brand/logo.png', url).toString(),
		sameAs: officialSocialProfiles.map(({ url }) => url),
		parentOrganization: { '@type': 'Organization', name: 'Alerta Creative', url: alertaUrl },
	};
}
