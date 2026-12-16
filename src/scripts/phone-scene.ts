import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

// Values the scroll animations change. The render loop reads them every frame.
export type PhoneState = {
	x: number;
	y: number;
	scale: number;
	rotX: number;
	rotY: number;
	spin: number;
	exit: number;
	screen: number;
	visible: boolean;
};

export type PhoneScene = {
	state: PhoneState;
	viewport: () => { w: number; h: number };
	setGlow: (color: string) => void;
};

const W = 1;
const H = 2.1;
const R = 0.15;

function roundedRect(w: number, h: number, r: number) {
	const s = new THREE.Shape();
	const x = -w / 2;
	const y = -h / 2;
	s.moveTo(x + r, y);
	s.lineTo(x + w - r, y);
	s.quadraticCurveTo(x + w, y, x + w, y + r);
	s.lineTo(x + w, y + h - r);
	s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
	s.lineTo(x + r, y + h);
	s.quadraticCurveTo(x, y + h, x, y + h - r);
	s.lineTo(x, y + r);
	s.quadraticCurveTo(x, y, x + r, y);
	return s;
}

// A flat rounded rectangle whose texture fills it edge to edge.
function panel(w: number, h: number, r: number) {
	const g = new THREE.ShapeGeometry(roundedRect(w, h, r), 16);
	const pos = g.attributes.position;
	const uv = g.attributes.uv;
	for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
	uv.needsUpdate = true;
	return g;
}

async function loadScreen(url: string, maxAniso: number) {
	const img = new Image();
	img.decoding = 'async';
	img.src = url;
	await img.decode();
	const c = document.createElement('canvas');
	c.width = 900;
	c.height = 1980;
	const ctx = c.getContext('2d')!;
	// Cover the canvas, like CSS object-fit: cover, so real screenshots of any size fit.
	const iw = img.naturalWidth || c.width;
	const ih = img.naturalHeight || c.height;
	const k = Math.max(c.width / iw, c.height / ih);
	ctx.drawImage(img, (c.width - iw * k) / 2, (c.height - ih * k) / 2, iw * k, ih * k);
	const t = new THREE.CanvasTexture(c);
	t.colorSpace = THREE.SRGBColorSpace;
	t.anisotropy = maxAniso;
	return t;
}

function glowTexture() {
	const c = document.createElement('canvas');
	c.width = c.height = 256;
	const ctx = c.getContext('2d')!;
	const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
	g.addColorStop(0, 'rgba(255,255,255,1)');
	g.addColorStop(0.35, 'rgba(255,255,255,0.35)');
	g.addColorStop(1, 'rgba(255,255,255,0)');
	ctx.fillStyle = g;
	ctx.fillRect(0, 0, 256, 256);
	return new THREE.CanvasTexture(c);
}

export async function initPhoneScene(canvas: HTMLCanvasElement, screens: string[]): Promise<PhoneScene | null> {
	let renderer: THREE.WebGLRenderer;
	try {
		renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
	} catch {
		return null;
	}

	const mobile = matchMedia('(max-width: 899px)').matches;
	renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.5 : 2));
	renderer.outputColorSpace = THREE.SRGBColorSpace;
	renderer.toneMapping = THREE.ACESFilmicToneMapping;

	const scene = new THREE.Scene();
	const pmrem = new THREE.PMREMGenerator(renderer);
	scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

	const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
	camera.position.z = 7.5;

	const rim = new THREE.DirectionalLight('#d4ff3f', 3);
	rim.position.set(-3, 2, -2);
	scene.add(rim);
	const key = new THREE.DirectionalLight('#ffffff', 1.2);
	key.position.set(3, 3, 4);
	scene.add(key);

	// Hierarchy: root (scroll position) > tilt (pointer + idle float) > phone (scroll rotation).
	const root = new THREE.Group();
	const tilt = new THREE.Group();
	const phone = new THREE.Group();
	root.add(tilt);
	tilt.add(phone);
	scene.add(root);

	const glowMat = new THREE.MeshBasicMaterial({
		map: glowTexture(),
		color: '#d4ff3f',
		transparent: true,
		opacity: 0.32,
		depthWrite: false,
		blending: THREE.AdditiveBlending,
	});
	const glow = new THREE.Mesh(new THREE.PlaneGeometry(5, 5), glowMat);
	glow.position.z = -1.5;
	root.add(glow);

	// Body
	const body = new THREE.ExtrudeGeometry(roundedRect(W, H, R), {
		depth: 0.07,
		bevelEnabled: true,
		bevelThickness: 0.02,
		bevelSize: 0.02,
		bevelSegments: 6,
		curveSegments: 24,
	});
	body.center();
	const frameMat = new THREE.MeshPhysicalMaterial({ color: '#2b2e35', metalness: 0.9, roughness: 0.3, clearcoat: 0.6 });
	phone.add(new THREE.Mesh(body, frameMat));
	const front = 0.056;

	// Front glass, screen and camera cutout
	const black = new THREE.MeshPhysicalMaterial({ color: '#050506', roughness: 0.15, metalness: 0.2, clearcoat: 1 });
	const glass = new THREE.Mesh(panel(W + 0.02, H + 0.02, R + 0.01), black);
	glass.position.z = front;
	phone.add(glass);

	const maxAniso = renderer.capabilities.getMaxAnisotropy();
	const textures = await Promise.all(screens.map((s) => loadScreen(s, maxAniso)));
	const screenMat = new THREE.MeshBasicMaterial({ map: textures[0], toneMapped: false });
	const screen = new THREE.Mesh(panel(W - 0.08, H - 0.08, R - 0.04), screenMat);
	screen.position.z = front + 0.001;
	phone.add(screen);

	const island = new THREE.Mesh(panel(0.28, 0.08, 0.04), new THREE.MeshBasicMaterial({ color: '#000000' }));
	island.position.set(0, H / 2 - 0.12, front + 0.002);
	phone.add(island);

	// Side buttons
	const btnMat = frameMat;
	const btnGeo = new THREE.BoxGeometry(0.02, 0.2, 0.04);
	const power = new THREE.Mesh(btnGeo, btnMat);
	power.position.set(W / 2 + 0.03, 0.35, 0);
	phone.add(power);
	for (const y of [0.55, 0.28]) {
		const vol = new THREE.Mesh(btnGeo, btnMat);
		vol.position.set(-W / 2 - 0.03, y, 0);
		phone.add(vol);
	}

	// Back camera bump with three lenses
	const back = new THREE.Group();
	back.rotation.y = Math.PI;
	back.position.set(0, H / 2 - 0.34, -front);
	const bump = new THREE.Mesh(
		new THREE.ExtrudeGeometry(roundedRect(0.46, 0.46, 0.12), { depth: 0.02, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 4 }),
		new THREE.MeshPhysicalMaterial({ color: '#1d2026', metalness: 0.6, roughness: 0.25, clearcoat: 1 }),
	);
	bump.position.set(-0.12, 0, 0);
	back.add(bump);
	const lensGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.04, 32);
	const lensMat = new THREE.MeshPhysicalMaterial({ color: '#0a0b10', metalness: 0.4, roughness: 0.05, clearcoat: 1 });
	for (const [x, y] of [[-0.21, 0.1], [-0.21, -0.12], [-0.02, -0.01]]) {
		const lens = new THREE.Mesh(lensGeo, lensMat);
		lens.rotation.x = Math.PI / 2;
		lens.position.set(x, y, 0.04);
		back.add(lens);
	}
	phone.add(back);

	const state: PhoneState = { x: 0, y: 0, scale: 1, rotX: 0, rotY: 0, spin: 0, exit: 0, screen: 0, visible: true };

	const viewport = () => {
		const h = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
		return { w: h * camera.aspect, h };
	};

	const resize = () => {
		const w = canvas.clientWidth;
		const h = canvas.clientHeight;
		renderer.setSize(w, h, false);
		camera.aspect = w / h;
		camera.updateProjectionMatrix();
	};
	resize();
	new ResizeObserver(resize).observe(canvas);

	const pointer = { x: 0, y: 0 };
	addEventListener('pointermove', (e) => {
		pointer.x = (e.clientX / innerWidth) * 2 - 1;
		pointer.y = (e.clientY / innerHeight) * 2 - 1;
	});

	const glowColor = new THREE.Color('#d4ff3f');
	const setGlow = (color: string) => glowColor.set(color);

	const clock = new THREE.Clock();
	renderer.setAnimationLoop(() => {
		if (!state.visible) return;
		const t = clock.getElapsedTime();
		root.position.set(state.x, state.y + state.exit, 0);
		root.scale.setScalar(state.scale);
		tilt.position.y = Math.sin(t * 1.1) * 0.05;
		tilt.rotation.y += (pointer.x * 0.28 - tilt.rotation.y) * 0.06;
		tilt.rotation.x += (pointer.y * 0.16 - tilt.rotation.x) * 0.06;
		tilt.rotation.z = Math.sin(t * 0.7) * 0.02;
		phone.rotation.set(state.rotX, state.rotY + state.spin, 0);
		const tex = textures[Math.max(0, Math.min(textures.length - 1, state.screen))];
		if (screenMat.map !== tex) screenMat.map = tex;
		glowMat.color.lerp(glowColor, 0.06);
		rim.color.lerp(glowColor, 0.06);
		renderer.render(scene, camera);
	});

	return { state, viewport, setGlow };
}
