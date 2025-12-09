'use client';

import { Typography as MTTypography } from '@material-tailwind/react';
import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';
import KaryaCarousel from '@/components/karya-carousel';

const Typography = withDefaultHandlers(MTTypography);

export function Karya() {
	return (
		<section
			className='container mx-auto flex flex-col items-center px-4 py-10'
			id='karya'
		>
			<Typography
				variant='paragraph'
				className='text-center mb-2 text-telabang-gold text-sm font-bold'
			>
				Karya Kami
			</Typography>
			<Typography
				variant='h3'
				className='text-center text-blue-gray-900 text-3xl font-bold'
			>
				Hasil Karya Sanggar
			</Typography>
			<Typography
				variant='paragraph'
				className='mt-2 lg:max-w-4xl mb-8 w-full text-center font-normal text-gray-500'
			>
				Sanggar Seni Budaya Telabang telah menghasilkan berbagai karya tari tradisional Kalimantan Timur yang mempesona. Karya-karya ini merupakan hasil dedikasi para seniman dalam melestarikan dan
				mengembangkan seni budaya lokal, khususnya tari-tarian pedalaman yang kaya akan nilai filosofis dan keindahan gerakan.
			</Typography>
			<div className='mt-8 w-full flex justify-center'>
				<KaryaCarousel />
			</div>
		</section>
	);
}

export default Karya;
