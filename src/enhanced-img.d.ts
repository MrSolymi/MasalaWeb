// Type declaration for gallery images imported with an explicit width list,
// e.g. `photo.webp?w=640;1024;1536&enhanced`. That makes `@sveltejs/enhanced-img`
// emit width-based (`w`) srcsets, so the `sizes` attribute on a tile is honoured.
// The package itself only declares the bare `*?enhanced` form.
//
// This must stay a global script file (no top-level import/export), otherwise
// TypeScript treats the wildcard below as a module augmentation and rejects it.
declare module '*&enhanced' {
	import type { Picture } from '@sveltejs/enhanced-img';

	const value: Picture;
	export default value;
}
