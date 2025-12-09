'use client';

import { Typography as MTTypography, Button as MTButton } from '@material-tailwind/react';
import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';
import Link from 'next/link';
import { PRESTASI } from '../../public/data/prestasi';

import { useEffect } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';

const Typography = withDefaultHandlers(MTTypography);
const Button = withDefaultHandlers(MTButton);

// Ambil prestasi tahun terbaru
const getLatestYear = () => {
	return PRESTASI.reduce((latest, current) => {
		return parseInt(current.tahun) > parseInt(latest) ? current.tahun : latest;
	}, '0');
};

const latestYear = getLatestYear();
const latestAchievements = PRESTASI.filter((item) => item.tahun === latestYear);

export function OurStats() {
	useEffect(() => {
		AOS.init({
			duration: 800,
			once: true,
		});
	});

	return (
		<section
			className='container mx-auto grid gap-10 px-8 py-44 lg:grid-cols-1 lg:gap-20 xl:grid-cols-2 xl:place-items-center'
			id='prestasi'
		>
			<div className='relative'>
				<div className='absolute -top-10 -left-10 w-20 h-20 bg-orange-100 rounded-full opacity-50 z-0'></div>
				<div className='relative z-10'>
					<Typography
						variant='h6'
						color='orange'
						className='mb-6 font-medium flex items-center'
					>
						<i className='fa-solid fa-trophy text-orange-500 mr-2'></i> Prestasi Kami
					</Typography>
					<Typography
						className='text-5xl font-bold leading-tight lg:w-3/4'
						color='blue-gray'
					>
						Pencapaian Terbaru
					</Typography>
					<Typography
						variant='lead'
						className='mt-3 w-full !text-gray-500 lg:w-9/12'
					>
						Sanggar Seni Budaya Telabang telah meraih berbagai prestasi dalam melestarikan dan mengembangkan seni budaya Kalimantan Timur.
					</Typography>
					<div className='mt-8'>
						<Link href='/prestasi'>
							<Button
								color='orange'
								className='mt-4 flex items-center gap-2 px-6 py-3 shadow-lg hover:shadow-orange-500/20 transition-all'
							>
								<i className='fa-solid fa-award'></i> Lihat Semua Prestasi
							</Button>
						</Link>
					</div>
				</div>
			</div>
			<div className='relative'>
				<div className='absolute -bottom-10 -right-10 w-24 h-24 bg-blue-100 rounded-full opacity-50 z-0'></div>
				<div className='grid grid-cols-1 md:grid-cols-2 gap-4 gap-x-12 relative z-10'>
					{latestAchievements.map((prestasi, index) => (
						<div
							key={index}
							className='bg-white p-6 rounded-lg shadow-md border border-gray-200 hover:shadow-xl transition-all duration-300 hover:border-orange-200 relative overflow-hidden group'
							data-aos='fade-up'
							data-aos-delay={`${index * 100}`}
						>
							<div className='absolute -right-4 -top-4 bg-orange-500/10 w-16 h-16 rounded-full group-hover:scale-110 transition-all duration-300'></div>
							<Typography
								variant='h6'
								color='blue-gray'
								className='mb-2 flex items-center'
							>
								<i className='fa-solid fa-calendar-days text-orange-500 mr-2'></i> {prestasi.tahun}
							</Typography>
							<Typography className='font-bold text-lg'>{prestasi.judul}</Typography>
							<div className='absolute bottom-2 right-2 opacity-10'>
								<i className='fa-solid fa-medal text-4xl text-orange-900'></i>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}

export default OurStats;
