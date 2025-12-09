'use client';

import AboutCard from '@/components/about-card';
import { PROFILE } from '../../public/data/profile';

import { Typography as MTTypography } from '@material-tailwind/react';
import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';
import { useEffect } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';

const Typography = withDefaultHandlers(MTTypography);

export function AboutUs() {
	useEffect(() => {
		AOS.init({
			duration: 800,
			once: true,
		});
	});

	return (
		<section
			className='container mx-auto flex flex-col items-center px-4 py-10'
			id='about-us'
		>
			<Typography
				variant='paragraph'
				className='text-center mb-2 text-telabang-gold text-sm font-bold'
			>
				{'Tentang Kami'}
			</Typography>
			<Typography
				variant='h3'
				className='text-center text-blue-gray-900 text-3xl font-bold'
			>
				Sanggar Seni Budaya Telabang
			</Typography>
			<Typography
				variant='paragraph'
				className='mt-2 lg:max-w-4xl mb-8 w-full text-center font-normal text-gray-500'
			>
				Selamat datang di Sanggar Seni Budaya Telabang, tempat di mana seni dan budaya Kalimantan Timur terus hidup dan berkembang. Kami berkomitmen untuk melestarikan warisan budaya lokal sambil
				menginspirasi generasi muda untuk mencintai seni tradisional.
			</Typography>
			<div className='mt-10 w-full grid grid-cols-1 md:grid-cols-2 gap-6'>
				<div data-aos='fade-right'>
					<AboutCard
						title='Sejarah Sanggar'
						description={PROFILE.sejarah.deskripsi}
					/>
				</div>
				<div data-aos='fade-left'>
					<AboutCard
						title='Visi & Misi'
						description='Mengembangkan seni dan budaya lokal Kalimantan Timur melalui pendidikan dan pelatihan yang berkelanjutan untuk generasi muda.'
					/>
				</div>
				<div
					className='md:col-span-2 mt-2'
					data-aos='fade-up'
				>
					<AboutCard
						title='Didirikan oleh Para Visioner'
						description={`Didirikan oleh ${PROFILE.pendiri.join(' dan ')} pada tahun ${
							PROFILE.tahunBerdiri
						}, Sanggar Seni Budaya Telabang telah menjadi rumah bagi seniman muda berbakat di Samarinda.`}
					/>
				</div>
			</div>
		</section>
	);
}

export default AboutUs;
