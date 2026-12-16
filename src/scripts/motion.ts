import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { initPhoneScene, type PhoneScene } from './phone-scene';

gsap.registerPlugin(ScrollTrigger, SplitText);

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const BASE = { bg: '#08090c', glow: '#d4ff3f' };
const TURN = Math.PI * 2;

type ProjectData = { screen: string; bg: string; glow: string };
const canvas = document.getElementById('scene') as HTMLCanvasElement | null;
const projects: ProjectData[] = JSON.parse(canvas?.dataset.projects || '[]');

let scene: PhoneScene | null = null;

// Smooth scrolling (mouse and trackpad; phones keep native scrolling)
if (!reduce) {
	const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -64 } });
	lenis.on('scroll', ScrollTrigger.update);
	gsap.ticker.add((t) => lenis.raf(t * 1000));
	gsap.ticker.lagSmoothing(0);
}

// Background and glow colour follow the project on screen
function paint(bg: string, glow: string) {
	gsap.to(root, { '--bg': bg, '--glow': glow, duration: 0.9, ease: 'power2.out', overwrite: 'auto' });
	scene?.setGlow(glow);
}

function colours() {
	projects.forEach((p, i) => {
		ScrollTrigger.create({
			trigger: `[data-project="${i}"]`,
			start: 'top 55%',
			end: 'bottom 55%',
			onToggle: (self) => self.isActive && paint(p.bg, p.glow),
		});
	});
	ScrollTrigger.create({
		trigger: '#work',
		start: 'top 55%',
		end: 'bottom 55%',
		onLeave: () => paint(BASE.bg, BASE.glow),
		onLeaveBack: () => paint(BASE.bg, BASE.glow),
	});
}

// Text animations
function text() {
	if (reduce) return;

	const name = document.querySelector<HTMLElement>('[data-hero-name]');
	if (name) {
		SplitText.create(name, {
			type: 'chars,lines',
			mask: 'lines',
			autoSplit: true,
			onSplit: (self) => {
				gsap.set(name, { visibility: 'visible' });
				return gsap.from(self.chars, { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.035, delay: 0.15 });
			},
		});
	}
	gsap.set('[data-hero]', { visibility: 'visible' });
	gsap.from('[data-hero]', { y: 24, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.12, delay: 0.55 });

	gsap.utils.toArray<HTMLElement>('[data-split]').forEach((el) => {
		SplitText.create(el, {
			type: 'lines',
			mask: 'lines',
			autoSplit: true,
			onSplit: (self) => {
				gsap.set(el, { visibility: 'visible' });
				return gsap.from(self.lines, {
					yPercent: 110,
					duration: 1.1,
					ease: 'expo.out',
					stagger: 0.08,
					scrollTrigger: { trigger: el, start: 'top 88%' },
				});
			},
		});
	});

	gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
		gsap.from(el, { y: 28, opacity: 0, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
	});

	const words = document.querySelector<HTMLElement>('[data-words]');
	if (words) {
		const split = SplitText.create(words, { type: 'words' });
		gsap.fromTo(
			split.words,
			{ opacity: 0.14 },
			{ opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: words, start: 'top 80%', end: 'bottom 50%', scrub: true } },
		);
	}

	gsap.fromTo(
		'[data-line-fill]',
		{ scaleY: 0 },
		{ scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#experience ol', start: 'top 70%', end: 'bottom 65%', scrub: true } },
	);
}

// The 3D phone and its scroll choreography
async function phone() {
	if (!canvas) return;
	if (reduce) {
		root.classList.add('no-3d');
		return;
	}
	try {
		scene = await initPhoneScene(canvas, projects.map((p) => p.screen));
	} catch (e) {
		console.error(e);
	}
	if (!scene) {
		root.classList.add('no-3d');
		return;
	}
	const { state, viewport } = scene;
	const count = projects.length;
	canvas.style.opacity = '1';

	type Pose = { x: number; y: number; scale: number; rotX: number; rotY: number };
	const lazy = (get: () => Pose) => ({
		x: () => get().x,
		y: () => get().y,
		scale: () => get().scale,
		rotX: () => get().rotX,
		rotY: () => get().rotY,
	});

	gsap.matchMedia().add({ desktop: '(min-width: 900px)', mobile: '(max-width: 899px)' }, (ctx) => {
		const desktop = !!ctx.conditions?.desktop;
		const hero = (): Pose => {
			const v = viewport();
			return desktop
				? { x: v.w * 0.28, y: v.h * 0.02, scale: 1.08, rotX: 0.12, rotY: -0.5 }
				: { x: 0, y: v.h * 0.22, scale: 0.58, rotX: 0.12, rotY: -0.4 };
		};
		const work = (): Pose => {
			const v = viewport();
			return desktop
				? { x: v.w * 0.21, y: -v.h * 0.02, scale: 1.18, rotX: 0, rotY: 0 }
				: { x: 0, y: v.h * 0.26, scale: 0.56, rotX: 0, rotY: 0 };
		};

		// Hero to the first project
		gsap.fromTo(state, lazy(hero), {
			...lazy(work),
			ease: 'none',
			scrollTrigger: { trigger: '#work', start: 'top bottom', end: 'top top', scrub: 1, invalidateOnRefresh: true },
		});

		// One full turn between projects; the screen swaps while the back faces the viewer
		const spin = gsap.timeline({
			scrollTrigger: { trigger: '#work', start: 'top top', end: 'bottom bottom', scrub: 1 },
		});
		for (let k = 1; k < count; k++) {
			spin.to(state, {
				spin: k * TURN,
				duration: 1,
				ease: 'power2.inOut',
				onUpdate: () => {
					state.screen = Math.round(state.spin / TURN);
				},
			});
		}

		// After the last project the phone scrolls away with the page
		gsap.fromTo(
			state,
			{ exit: 0 },
			{
				exit: () => viewport().h,
				ease: 'none',
				immediateRender: false,
				scrollTrigger: { trigger: '#work', start: 'bottom bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
			},
		);
	});

	ScrollTrigger.create({
		trigger: '#work',
		start: 'bottom top',
		onEnter: () => {
			state.visible = false;
			canvas.style.visibility = 'hidden';
		},
		onLeaveBack: () => {
			state.visible = true;
			canvas.style.visibility = 'visible';
		},
	});

	// Rise in on load
	gsap.fromTo(state, { exit: -1.6 }, { exit: 0, duration: 1.8, ease: 'expo.out', delay: 0.1 });
	ScrollTrigger.refresh();
}

// Buttons that lean toward the cursor
function magnetic() {
	if (reduce || matchMedia('(hover: none)').matches) return;
	document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
		const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
		const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
		el.addEventListener('pointermove', (e) => {
			const r = el.getBoundingClientRect();
			xTo((e.clientX - r.left - r.width / 2) * 0.35);
			yTo((e.clientY - r.top - r.height / 2) * 0.35);
		});
		el.addEventListener('pointerleave', () => {
			xTo(0);
			yTo(0);
		});
	});
}

function copy() {
	document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
		const label = btn.querySelector('[data-copy-label]');
		btn.addEventListener('click', async () => {
			if (!label) return;
			try {
				await navigator.clipboard.writeText(btn.dataset.copy ?? '');
				label.textContent = 'Copied ✓';
			} catch {
				label.textContent = 'Couldn’t copy';
			}
			setTimeout(() => (label.textContent = 'Copy email'), 2000);
		});
	});
}

(async () => {
	await document.fonts.ready;
	colours();
	text();
	magnetic();
	copy();
	await phone();
})();
