'use client';

import { Typography as MTTypography } from '@material-tailwind/react';
import { Button as MTButton } from '@material-tailwind/react';
import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';
import Link from 'next/link';

const Typography = withDefaultHandlers(MTTypography);
const Button = withDefaultHandlers(MTButton);
function Hero() {
	return (
		<div className="relative min-h-screen w-full bg-[url('/image/hero.png')] bg-cover bg-center bg-no-repeat flex items-center justify-center">
			<div className='absolute inset-0 h-full w-full bg-gray-900/60' />
			<div className='grid min-h-screen px-8'>
				<div className='container relative z-10 my-auto mx-auto grid place-items-center text-center'>
					<Typography
						variant='h4'
						color='white'
						className='mb-2 font-light'
					>
						- Samarinda -
					</Typography>
					<Typography
						variant='h1'
						color='white'
						className='lg:max-w-3xl'
					>
						Sanggar Seni Budaya Telabang
					</Typography>
					<Typography
						variant='lead'
						color='white'
						className='mt-1 mb-12 w-full md:max-w-full lg:max-w-2xl'
					>
						Bergabunglah dengan kami untuk melestarikan seni dan budaya tradisional Kalimantan Timur sejak 1990!
					</Typography>
					<div className='flex items-center'>
						<Link href='#contact-us'>
							<Button
								variant='gradient'
								color='white'
								size='md'
							>
								Bergabung Sekarang
							</Button>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Hero;
