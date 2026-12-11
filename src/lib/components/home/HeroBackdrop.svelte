<script lang="ts">
	// One pre-composed, softened collage of the gallery photos (see assets/res/hero).
	// Two crops so it fits any screen: a tall one for phones, a wide one from `md` up.
	import heroTall from '#lib/assets/res/hero/hero-tall.webp';
	import heroWide from '#lib/assets/res/hero/hero-wide.webp';
</script>

<!--
	Decorative backdrop that fills its (relatively positioned) parent. The photos are
	deliberately soft and dimmed: the hero text is what matters, the pictures are mood.
-->
<div aria-hidden="true" class="absolute inset-0 bg-[#14100d]">
	<picture class="block size-full">
		<source media="(min-width: 768px)" srcset={heroWide} />
		<img
			src={heroTall}
			alt=""
			width="900"
			height="1354"
			fetchpriority="high"
			decoding="async"
			class="size-full object-cover"
		/>
	</picture>

	<div class="scrim absolute inset-0"></div>
</div>

<style>
	/*
		Dark scrim so the hero text stays readable over the photos. Neutral black (not the brown
		theme colour) so the photos keep their own colours.

		Small screens: the text block is vertically centred, so the scrim is darkest across the
		middle half and eases off at the top and bottom edges. Desktop: the text is left-aligned,
		so the scrim is darkest on the left and fades out to the right.

		These opacities were tuned by measuring the real WCAG contrast of every hero text line over
		the rendered page at 320-1920px (EN + HU): all text stays above 5:1. Lowering them to show
		more of the photos will start to eat into that margin, so re-check contrast if you do.
	*/
	.scrim {
		background: linear-gradient(
			to bottom,
			rgb(0 0 0 / 0.55) 0%,
			rgb(0 0 0 / 0.74) 25%,
			rgb(0 0 0 / 0.74) 75%,
			rgb(0 0 0 / 0.55) 100%
		);
	}

	@media (min-width: 1024px) {
		.scrim {
			background: linear-gradient(
				to right,
				rgb(0 0 0 / 0.82),
				rgb(0 0 0 / 0.55) 55%,
				rgb(0 0 0 / 0.2)
			);
		}
	}
</style>
