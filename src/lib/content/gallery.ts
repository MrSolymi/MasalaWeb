import type { LocalizedText } from '#lib/i18n.ts';

import interior01 from '#lib/assets/res/gallery/interior-01.webp?w=640;1024;1536;2048&enhanced';
import interior02 from '#lib/assets/res/gallery/interior-02.webp?w=640;1024;1536;2048&enhanced';
import interior03 from '#lib/assets/res/gallery/interior-03.webp?w=640;1024;1536;2048&enhanced';
import interior04 from '#lib/assets/res/gallery/interior-04.webp?w=640;1024;1536;2048&enhanced';
import interior05 from '#lib/assets/res/gallery/interior-05.webp?w=640;1024;1536;2048&enhanced';
import interior06 from '#lib/assets/res/gallery/interior-06.webp?w=640;1024;1536;2048&enhanced';
import interior07 from '#lib/assets/res/gallery/interior-07.webp?w=640;1024;1536;2048&enhanced';
import interior08 from '#lib/assets/res/gallery/interior-08.webp?w=640;1024;1536;2048&enhanced';
import interior09 from '#lib/assets/res/gallery/interior-09.webp?w=640;1024;1536;2048&enhanced';
import interior10 from '#lib/assets/res/gallery/interior-10.webp?w=640;1024;1536;2048&enhanced';
import interior11 from '#lib/assets/res/gallery/interior-11.webp?w=640;1024;1536;2048&enhanced';
import exterior01 from '#lib/assets/res/gallery/exterior-01.webp?w=640;1024;1536;2048&enhanced';
import exterior02 from '#lib/assets/res/gallery/exterior-02.webp?w=640;1024;1536;2048&enhanced';
import food01 from '#lib/assets/res/gallery/food-01.webp?w=640;1024;1536;2048&enhanced';
import food02 from '#lib/assets/res/gallery/food-02.webp?w=640;1024;1536;2048&enhanced';
import food03 from '#lib/assets/res/gallery/food-03.webp?w=640;1024;1536;2048&enhanced';
import food04 from '#lib/assets/res/gallery/food-04.webp?w=640;1024;1536;2048&enhanced';
import food05 from '#lib/assets/res/gallery/food-05.webp?w=640;1024;1536;2048&enhanced';
import food06 from '#lib/assets/res/gallery/food-06.webp?w=640;1024;1536;2048&enhanced';

export interface GalleryPhoto {
	/** Matches the file name in assets/res/gallery (without extension). */
	id: string;
	src: typeof interior01;
	alt: LocalizedText;
	/**
	 * Optional Tailwind `object-position` class that picks which part of the
	 * photo stays visible when it is cropped into a tile (the lightbox always
	 * shows the full photo).
	 */
	position?: string;
}

// Display order: interleaved (interior / food / outdoors) so no row of the
// grid is all one kind of photo.
export const galleryPhotos: GalleryPhoto[] = [
	{
		id: 'interior-01',
		src: interior01,
		alt: {
			en: 'Dining room with exposed brick walls, a glowing red pendant lamp, and a wall-mounted sitar and mandolin.',
			hu: 'Étkezőtér tégla falakkal, izzó vörös függőlámpával, valamint a falon díszelgő sitárral és mandolinnal.'
		}
	},
	{
		id: 'food-01',
		src: food01,
		alt: {
			en: 'Butter chicken in a brass-handled kadai bowl, finished with a swirl of cream.',
			hu: 'Vajas csirke sárgaréz fogantyús kadai tálban, tejszínes mintával.'
		}
	},
	{
		id: 'interior-02',
		src: interior02,
		alt: {
			en: 'Cozy dining corner with sheer patterned curtains and a red glass pendant lamp.',
			hu: 'Hangulatos étkezősarok mintás függönyökkel és vörös üveg függőlámpával.'
		}
	},
	{
		id: 'exterior-01',
		src: exterior01,
		alt: {
			en: 'Garden terrace with tables and chairs under a large umbrella in front of the restaurant building.',
			hu: 'Kerti terasz asztalokkal és székekkel egy nagy napernyő alatt, az étteremépület előtt.'
		},
		position: 'object-[35%_50%]'
	},
	{
		id: 'interior-03',
		src: interior03,
		alt: {
			en: 'Dining room with mounted TV, woven wall art, and tables set with colorful mandala placemats.',
			hu: 'Étkezőtér felszerelt TV-vel, szövött falképpel és színes mandala terítővel megterített asztalokkal.'
		}
	},
	{
		id: 'food-02',
		src: food02,
		alt: {
			en: 'Calf curry in a brass-handled kadai bowl, topped with fresh coriander.',
			hu: 'Borjú curry sárgaréz fogantyús kadai tálban, friss korianderrel megszórva.'
		}
	},
	{
		id: 'interior-05',
		src: interior05,
		alt: {
			en: 'Warmly lit dining room with a shepherd tapestry and tables dressed in mandala-print linens.',
			hu: 'Meghitt fényű étkezőtér pásztorjelenetes faliszőnyeggel és mandala mintás terítőkkel megterített asztalokkal.'
		}
	},
	{
		id: 'interior-10',
		src: interior10,
		alt: {
			en: 'Dining room with exposed brick walls, wooden tables with colorful placemats, and blue, green and orange chairs.',
			hu: 'Étkezőtér látszó téglafalakkal, színes tányéralátétes faasztalokkal, valamint kék, zöld és narancssárga székekkel.'
		}
	},
	{
		id: 'food-05',
		src: food05,
		alt: {
			en: 'Grilled chicken pieces on a decorative blue-and-gold plate, served with a bowl of creamy tomato soup.',
			hu: 'Grillezett csirkefalatok kék-arany díszes tányéron, mellé egy tál krémes paradicsomleves.'
		},
		position: 'object-[50%_35%]'
	},
	{
		id: 'interior-08',
		src: interior08,
		alt: {
			en: 'Golden-hued dining room with embroidered curtains and a wall-mounted sitar.',
			hu: 'Aranyló fényű étkezőtér hímzett függönyökkel és a falra szerelt sitárral.'
		}
	},
	{
		id: 'food-03',
		src: food03,
		alt: {
			en: 'Creamy black lentil dal makhani in a copper kadai bowl, swirled with cream.',
			hu: 'Krémes fekete vajas lencse (dal makhani) rézszínű kadai tálban, tejszínnel díszítve.'
		}
	},
	{
		id: 'exterior-02',
		src: exterior02,
		alt: {
			en: 'Restaurant entrance with stone steps and an open door, seen through the garden greenery.',
			hu: 'Az étterem bejárata kőlépcsővel és nyitott ajtóval, a kert zöldjén át nézve.'
		}
	},
	{
		id: 'interior-04',
		src: interior04,
		alt: {
			en: 'Outdoor terrace seating with a large umbrella on a paved patio.',
			hu: 'Kültéri terasz nagy napernyővel, kövezett teraszon.'
		}
	},
	{
		id: 'interior-11',
		src: interior11,
		alt: {
			en: 'Bright dining room with white embroidered curtains, brick walls and tables set with colorful placemats.',
			hu: 'Világos étkezőtér fehér hímzett függönyökkel, téglafalakkal és színes tányéralátétekkel terített asztalokkal.'
		}
	},
	{
		id: 'food-06',
		src: food06,
		alt: {
			en: 'Naan bread in a wicker basket with biryani, a curry and a bowl of raita.',
			hu: 'Naan kenyér fonott kosárban, mellette biryani, curry és egy tál raita.'
		},
		position: 'object-[50%_70%]'
	},
	{
		id: 'interior-06',
		src: interior06,
		alt: {
			en: 'Outdoor terrace with lounge seating and dining tables under the trees.',
			hu: 'Kültéri terasz pihenő ülőgarnitúrával és étkezőasztalokkal a fák alatt.'
		}
	},
	{
		id: 'food-04',
		src: food04,
		alt: {
			en: 'Chickpea curry in a brass-handled kadai bowl, garnished with coriander.',
			hu: 'Csicseriborsós curry sárgaréz fogantyús kadai tálban, korianderrel díszítve.'
		}
	},
	{
		id: 'interior-07',
		src: interior07,
		alt: {
			en: 'Restaurant entrance with the Masala Garden sign and opening hours by the front door.',
			hu: 'Az étterem bejárata a Masala Garden felirattal és a nyitvatartással a bejárati ajtó mellett.'
		}
	},
	{
		id: 'interior-09',
		src: interior09,
		alt: {
			en: 'View of the terrace and restaurant building from the garden.',
			hu: 'Kilátás a teraszra és az étterem épületére a kertből.'
		}
	}
];
