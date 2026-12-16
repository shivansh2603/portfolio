// All the text on the site lives here. Edit this file to update your portfolio.

export const site = {
	name: 'Shivansh Prasad',
	first: 'Shivansh',
	last: 'Prasad',
	role: 'Flutter & Android developer',
	location: 'Ahmedabad, India',
	intro: 'I build mobile apps that hold up in the real world: on farm fields, at shop counters and in artists’ pockets.',
	available: true,
	resume: '', // set to '/resume.pdf' after copying your resume into the public folder
	email: 'prasadshivansh66@gmail.com',
	links: {
		github: 'https://github.com/shivansh2603',
		linkedin: 'https://www.linkedin.com/in/prasadshivansh26/',
	},
};

// Short facts shown at the bottom of the first screen.
export const facts = [
	{ label: 'Now', value: 'Associate Developer (Flutter) at Amnex' },
	{ label: 'Also', value: 'User Experience Officer at Nothing' },
	{ label: 'Based in', value: 'Ahmedabad, India' },
];

export const about = [
	'I’m a Flutter developer at Amnex Infotechnologies in Ahmedabad. I build field apps for government agriculture programmes in Gujarat, Chhattisgarh and Punjab: camera capture, Google Maps and drawing farm boundaries as polygons, used by teams on the ground.',
	'I care about how an app feels in someone’s hand: maps that stay smooth, no frame drops on mid-range phones, and clean MVVM code that’s easy to extend.',
	'Since 2024 I’ve also been a User Experience Officer at Nothing, alpha-testing unreleased earbuds, watches and headphones and their companion apps. It taught me to find what breaks before users do.',
];

export type Project = {
	name: string;
	kind: string;
	period: string;
	platforms: string;
	summary: string;
	work: string[];
	tech: string[];
	screen: string; // image shown on the 3D phone. Swap for a real screenshot later, e.g. '/screens/krushi-pragati.png'
	illustration: boolean; // set to false once `screen` is a real screenshot
	bg: string; // background tint while this project is on screen
	glow: string; // light colour behind the phone
	links?: { label: string; href: string }[];
};

export const projects: Project[] = [
	{
		name: 'Krushi Pragati',
		kind: 'Agriculture platform, built at Amnex',
		period: 'Jul 2025 – Present',
		platforms: 'Android & iOS',
		summary:
			'A production agriculture platform that gives farmers geo-tagging, crop insights, weather data and pest prediction across multiple regions.',
		work: [
			'Camera, Google Maps and polygon-drawing modules for mapping farm plots',
			'A real-time advisory module that connects farmers with experts',
			'MVVM architecture with REST APIs, tuned for production-scale workloads',
		],
		tech: ['Flutter', 'MVVM', 'REST APIs', 'Google Maps SDK'],
		screen: '/screens/krushi-pragati.svg',
		illustration: true,
		bg: '#06140c',
		glow: '#7ee081',
		links: [], // add the Play Store and App Store links here
	},
	{
		name: 'Bill & Stock',
		kind: 'Inventory and billing',
		period: 'Jan – Feb 2026',
		platforms: 'Flutter',
		summary:
			'An inventory and billing app with real-time stock tracking, automated billing and a full transaction history, so shop owners stop reconciling by hand.',
		work: [
			'Automated billing workflows and persistent transaction history',
			'Firebase authentication, real-time sync and cloud persistence',
		],
		tech: ['Flutter', 'Firebase', 'REST APIs'],
		screen: '/screens/bill-and-stock.svg',
		illustration: true,
		bg: '#140e04',
		glow: '#ffb547',
	},
	{
		name: 'Artistico',
		kind: 'Social platform for artists',
		period: '2026',
		platforms: 'Native Android',
		summary:
			'A social network for artists with content discovery, real-time messaging, contests and community challenges.',
		work: [
			'Led Android development as the founding Android developer',
			'Fluid Jetpack Compose UI for the feed, messaging and contest modules',
			'Firebase authentication, real-time data and push notifications',
		],
		tech: ['Kotlin', 'Jetpack Compose', 'Firebase'],
		screen: '/screens/artistico.svg',
		illustration: true,
		bg: '#14060f',
		glow: '#ff5d8f',
	},
];

export const experience = [
	{
		company: 'Amnex Infotechnologies',
		role: 'Associate Developer (Flutter)',
		period: 'May 2025 – Present',
		place: 'Ahmedabad',
		note: 'Production Flutter apps with camera, maps and polygon drawing for geospatial field-data capture. Agriculture apps for government clients in three states.',
	},
	{
		company: 'Artistico Nest',
		role: 'Founding Android Developer',
		period: 'Mar – Jun 2026',
		place: '',
		note: 'Led Android development of an artist-centric social platform: discovery, real-time messaging, contests and challenges.',
	},
	{
		company: 'Nothing',
		role: 'User Experience Officer',
		period: 'Mar 2024 – Present',
		place: 'Gurugram',
		note: 'Alpha and performance testing of unreleased earbuds, smartwatches, headphones and their companion Android apps, with diagnostic bug reports for engineering.',
	},
	{
		company: 'Amnex Infotechnologies',
		role: 'App Developer Intern',
		period: 'Aug – Nov 2024',
		place: 'New Delhi',
		note: 'Android UI in Kotlin with Jetpack Compose and XML views, including authentication and validation flows.',
	},
];

export const skills = [
	{ group: 'Languages', items: ['Dart', 'Kotlin', 'Java', 'JavaScript'] },
	{ group: 'Frameworks', items: ['Flutter', 'Jetpack Compose', 'Android Views (XML)', 'Android SDK'] },
	{ group: 'Architecture', items: ['MVVM', 'Clean Architecture', 'REST APIs', 'State management'] },
	{ group: 'Tools', items: ['Firebase', 'Retrofit', 'Google Maps SDK', 'Git & GitHub', 'Android Studio', 'Figma'] },
];

// Words in the moving rows of the skills section.
export const marquee = [
	['Flutter', 'Dart', 'Kotlin', 'Jetpack Compose', 'Firebase', 'Google Maps SDK'],
	['MVVM', 'Clean Architecture', 'REST APIs', 'Retrofit', 'Android SDK', 'Figma'],
];

export const certifications = [
	'AWS Academy Cloud Foundations',
	'AWS Academy Data Analytics',
	'Google Play Academy: Store Listing',
	'Introduction to Android Mobile Application Development',
	'Version Control',
];

export const education = {
	degree: 'B.Tech, Computer Science and Engineering',
	school: 'Galgotias University',
	period: '2021 – 2025',
};
