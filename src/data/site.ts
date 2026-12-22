// All the text on the site lives here. Edit this file to update your portfolio.
//
// Writing tips for the handwritten "pen" effects:
//   *phrase*  gets a pen underline
//   [phrase]  gets a pen oval drawn around it
// They work in `bio` and in each project's `summary`.
//
// Anything marked PLACEHOLDER is waiting for your real content.

import type { MarginaliaPortfolioTemplateProps } from '../components/marginalia/MarginaliaPortfolio';

export const site = {
	name: 'Shivansh Prasad',
	role: 'Flutter & Android Developer',
	location: 'Ahmedabad',
	email: 'prasadshivansh66@gmail.com',
	github: 'https://github.com/shivansh2603',
	linkedin: 'https://www.linkedin.com/in/prasadshivansh26/',
	resume: '', // set to '/resume.pdf' after copying your resume (without phone number) into the public folder
	description:
		'Shivansh Prasad, Flutter & Android developer in Ahmedabad, India. Production apps with maps, camera and real-time data.',
};

export const portfolio: MarginaliaPortfolioTemplateProps = {
	name: site.name,
	role: site.role,
	year: '2026',
	location: site.location,
	title: 'Portfolio', // the giant word on the cover
	docLabel: 'Curriculum Vitae',
	// the rubber stamp on the cover; set to null to hide it
	stamp: {
		ring: 'Available for work · 2026 · Ahmedabad ·',
		center: 'Open\nto work',
		href: 'mailto:' + site.email,
	},

	// ---------- Hello
	portrait: '/placeholders/portrait.svg', // PLACEHOLDER: your photo, e.g. '/photo.jpg' in the public folder
	traits: ['detail-oriented', 'calm under deadlines', 'curious', 'user-first', 'fast learner', 'team player'], // PLACEHOLDER: your 6 words
	greeting: 'Hello.',
	bio: 'I’m a Flutter developer at Amnex Infotechnologies in Ahmedabad, building *field apps* for government agriculture programmes in Gujarat, Chhattisgarh and Punjab: camera capture, Google Maps and farm boundaries drawn as polygons. I care about how an app [feels in the hand]: maps that stay smooth, no dropped frames on mid-range phones, and clean MVVM code that’s easy to extend. Since 2024 I’ve also alpha-tested unreleased Nothing products, which taught me to *find what breaks* before users do.',
	// the "at a glance" strip under the bio
	glance: [
		{ label: 'Based in', value: 'Ahmedabad, India' },
		{ label: 'Right now', value: 'Associate Developer (Flutter) at Amnex' },
		{ label: 'Focus', value: 'Flutter and native Android' },
		{ label: 'Open to', value: 'New roles in 2026' }, // PLACEHOLDER: e.g. 'Full-time roles and freelance'
	],

	// ---------- Education
	educationIntro: 'Computer Science at university, then straight into shipping production apps.',
	education: [
		{ title: 'B.Tech, Computer Science and Engineering', place: 'Galgotias University', period: '2021 – 2025', circled: true },
		{ title: 'Google Play Academy: Store Listing', place: 'Google' },
		{ title: 'Introduction to Android Mobile Application Development' },
		{ title: 'AWS Academy Cloud Foundations', place: 'AWS Academy' },
		{ title: 'AWS Academy Data Analytics', place: 'AWS Academy' },
		{ title: 'Version Control' },
	],
	cvUrl: site.linkedin, // PLACEHOLDER: switch to your resume's full URL once the site is online
	cvNote: 'my full profile',
	languages: [
		// PLACEHOLDER: your languages. value is how far the pen line goes, from 0 to 1
		{ name: 'Hindi', level: 'native', value: 1 },
		{ name: 'English', level: 'fluent', value: 0.85 },
	],

	// ---------- Experience
	experienceIntro: 'Since 2024: production field apps, a startup’s Android app, and testing hardware before it launches.',
	experienceNote: 'where the real learning happened',
	experience: [
		{
			role: 'Associate Developer (Flutter)',
			company: 'Amnex Infotechnologies',
			period: 'May 2025 – now',
			place: 'Ahmedabad',
			current: true,
			points: [
				'Production Flutter apps with camera, Google Maps and polygon drawing for geospatial field-data capture',
				'Agriculture apps for government clients in Gujarat, Chhattisgarh and Punjab',
				'MVVM architecture with REST APIs, tuned for production-scale workloads',
			],
			note: 'used by field teams in 3 states',
		},
		{
			role: 'Founding Android Developer',
			company: 'Artistico Nest',
			period: 'Mar – Jun 2026',
			points: [
				'Led Android development of an artist-centric social platform',
				'Discovery feed, real-time messaging, contests and community challenges in Jetpack Compose',
			],
			note: 'first Android hire',
		},
		{
			role: 'User Experience Officer',
			company: 'Nothing',
			period: 'Mar 2024 – now',
			place: 'Gurugram',
			points: [
				'Alpha and performance testing of unreleased earbuds, smartwatches and headphones',
				'Diagnostic bug reports on the companion Android apps for the engineering team',
			],
			note: 'I break things before you buy them',
		},
		{
			role: 'App Developer Intern',
			company: 'Amnex Infotechnologies',
			period: 'Aug – Nov 2024',
			place: 'New Delhi',
			points: ['Android UI in Kotlin with Jetpack Compose and XML views, including authentication and validation flows'],
		},
	],

	// ---------- Skills
	tools: [
		{ name: 'Flutter', mark: 'flutter', bg: '#ffffff', fg: '#02569b', note: 'every day, in production' },
		{ name: 'Dart', mark: 'Da', bg: '#0175c2', fg: '#ffffff', note: 'the language I think in' },
		{ name: 'Kotlin', mark: 'Kt', bg: '#7f52ff', fg: '#ffffff', note: 'Jetpack Compose for native Android' },
		{ name: 'Firebase', mark: 'Fb', bg: '#ffca28', fg: '#1d1d1f', note: 'auth, real-time sync and push' },
		{ name: 'Android Studio', mark: 'AS', bg: '#3ddc84', fg: '#073042', note: 'where the apps get built' },
		{ name: 'Git', mark: 'Git', bg: '#f05032', fg: '#ffffff', note: 'small commits, clear messages' },
	],
	toolNote: 'hover a tool',
	skillsIntro:
		'Mobile apps that stay smooth on mid-range phones, built on an architecture that’s easy to extend and easy to hand over.',
	skillGroups: [
		{ title: 'Mobile', items: ['Flutter', 'Jetpack Compose', 'Android SDK', 'Android Views (XML)'] },
		{ title: 'Architecture', items: ['MVVM', 'Clean Architecture', 'State management'] },
		{ title: 'Data & services', items: ['REST APIs', 'Retrofit', 'Firebase', 'Google Maps SDK'] },
		{ title: 'Design & tools', items: ['Figma', 'Git', 'Android Studio'] },
	],
	books: [
		// PLACEHOLDER: up to 7 books you've read. color is the book's spine colour
		{ title: 'Your book title', color: '#2f3b52' },
		{ title: 'Another book', color: '#d9a441' },
		{ title: 'One more book', color: '#c9473b' },
		{ title: 'And one more', color: '#f2efe8' },
	],
	booksNote: 'on my desk right now',

	// ---------- Projects and case studies
	projectsNote: 'three apps, three different problems',
	projects: [
		{
			name: 'Krushi Pragati',
			tagline: 'Farm insights in every field.',
			kind: 'Agriculture platform · Android & iOS',
			year: '2025',
			summary:
				'A production agriculture platform that gives farmers *geo-tagging*, crop insights, weather and pest prediction across multiple regions. I built the camera, Google Maps and [polygon-drawing] modules for mapping farm plots, plus a real-time advisory module that connects farmers with experts.',
			challenge: 'Map farm plots accurately, out in the field, on everyday Android phones.', // PLACEHOLDER: your own words
			role: 'Camera, maps and advisory modules, in Flutter',
			stack: ['Flutter', 'Dart', 'Google Maps SDK', 'Camera', 'REST APIs', 'MVVM'],
			decision: 'Polygon drawing on top of Google Maps, so plots are mapped by tracing them on screen, not by typing in coordinates.', // PLACEHOLDER: check, or use your own
			note: 'real screenshots coming soon', // PLACEHOLDER: remove once shots are real
			images: [],
			shots: ['/screens/krushi-pragati.svg'], // PLACEHOLDER: 3 real screenshots, e.g. '/screens/krushi-1.png'
			accent: '#3f8f4f',
			tag: 'in production',
		},
		{
			name: 'Bill & Stock',
			tagline: 'Stock and bills, always in sync.',
			kind: 'Inventory & billing · Flutter',
			year: '2026',
			summary:
				'An inventory and billing app with *real-time stock tracking*, automated billing and a full transaction history, so shop owners [stop reconciling by hand]. Firebase handles sign-in, real-time sync and cloud storage.',
			challenge: 'Keep stock and bills in step without the owner checking them by hand.', // PLACEHOLDER: your own words
			role: 'The Flutter app and its Firebase backend', // PLACEHOLDER: check
			stack: ['Flutter', 'Dart', 'Firebase Auth', 'Firebase sync', 'Cloud Storage'],
			decision: 'Real-time sync through Firebase, so stock levels change the moment a bill is saved.', // PLACEHOLDER: check, or use your own
			note: 'real screenshots coming soon', // PLACEHOLDER
			images: [],
			shots: ['/screens/bill-and-stock.svg'], // PLACEHOLDER
			accent: '#c98a1a',
			tag: 'Flutter + Firebase',
		},
		{
			name: 'Artistico',
			tagline: 'A home for artists online.',
			kind: 'Social platform · Native Android',
			year: '2026',
			summary:
				'A social network for artists with *content discovery*, real-time messaging, contests and community challenges. As the founding Android developer I built a fluid [Jetpack Compose] UI for the feed, messaging and contests, on top of Firebase auth, real-time data and push notifications.',
			challenge: 'Make a social app feel fluid from day one, as its first Android developer.', // PLACEHOLDER: your own words
			role: 'Founding Android developer',
			stack: ['Kotlin', 'Jetpack Compose', 'Firebase Auth', 'Real-time data', 'Push notifications'],
			decision: 'Jetpack Compose from the very first screen, to keep the feed, messaging and contests fluid.', // PLACEHOLDER: check, or use your own
			note: 'real screenshots coming soon', // PLACEHOLDER
			images: [],
			shots: ['/screens/artistico.svg'], // PLACEHOLDER
			accent: '#d4457a',
			tag: 'native Android',
		},
	],

	// ---------- Fun facts
	factsNote: 'the things that never fit on a CV',
	facts: [
		// PLACEHOLDER: 4 to 6 facts. Doodles: guitar, dumbbell, music, plane, coffee, camera,
		// plant, book, headphones, globe, cat, pencil, mountain, heart
		{ doodle: 'coffee', text: 'Fun fact coming soon' },
		{ doodle: 'headphones', text: 'Fun fact coming soon' },
		{ doodle: 'globe', text: 'Fun fact coming soon' },
		{ doodle: 'pencil', text: 'Fun fact coming soon' },
	],

	// ---------- Thank you
	thanks: 'Thank you',
	email: site.email,
	links: [
		{ label: 'LinkedIn', href: site.linkedin },
		{ label: 'GitHub', href: site.github },
		...(site.resume ? [{ label: 'Resume', href: site.resume }] : []),
	],
	letter:
		'Thanks for scrolling this far.\n\nI build Flutter and Android apps that hold up in the real world: on farm fields, at shop counters and in artists’ pockets.\n\nIf you’re building something people will carry in their pocket, I’d love to hear about it.',
	signature: 'Shivansh',

	// Fonts come from the font packages imported in Layout.astro, not from Google Fonts.
	fonts: { href: null },
};
