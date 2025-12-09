import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';
import { IconButton as MTIconButton, Button as MTButton, Typography as MTTypography } from '@material-tailwind/react';
import { KONTAK } from '../../public/data/kontak';
import Link from 'next/link';
import { useEffect } from 'react';

import AOS from 'aos';
import 'aos/dist/aos.css';

const Button = withDefaultHandlers(MTButton);
const IconButton = withDefaultHandlers(MTIconButton);
const Typography = withDefaultHandlers(MTTypography);

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
	useEffect(() => {
		AOS.init({
			duration: 800,
			once: true,
		});
	});

	return (
		<footer
			className='pb-5 p-10 md:pt-10'
			id='contact-us'
		>
			<div className='container flex flex-col mx-auto'>
				<div
					className='flex !w-full py-10 mb-5 md:mb-20 flex-col justify-center !items-center bg-gray-900 max-w-6xl mx-auto rounded-2xl p-5'
					data-aos='fade-up'
				>
					<Typography
						className='text-2xl md:text-3xl text-center font-bold '
						color='white'
						data-aos='fade-up'
						data-aos-delay='100'
					>
						Butuh Pertunjukan Seni Budaya Kalimantan?
					</Typography>
					<Typography
						color='white'
						className=' md:w-7/12 text-center my-3 !text-base'
						data-aos='fade-up'
						data-aos-delay='200'
					>
						Sanggar Seni Budaya Telabang menyediakan jasa pertunjukan tari tradisional, musik etnik, dan upacara adat untuk berbagai acara seperti pernikahan, festival, dan event perusahaan.
					</Typography>
					<div
						className='flex w-full md:w-fit gap-3 mt-2 flex-col md:flex-row justify-center items-center mx-auto'
						data-aos='fade-up'
						data-aos-delay='300'
					>
						<Link
							href={`https://wa.me/${KONTAK.whatsapp}`}
							target='_blank'
							rel='noopener noreferrer'
							className='w-full md:w-auto text-center'
						>
							<Button
								color='white'
								size='md'
								placeholder={''}
								className='flex items-center justify-center gap-2 w-full md:w-auto'
							>
								<i className='fa-brands fa-whatsapp text-lg' />
								Pesan Sekarang
							</Button>
						</Link>
						<Link
							href={`https://wa.me/${KONTAK.whatsappCostume}`}
							target='_blank'
							rel='noopener noreferrer'
							className='w-full md:w-auto text-center'
						>
							<Button
								color='orange'
								size='md'
								placeholder={''}
								className='flex items-center justify-center gap-2 w-full md:w-auto'
							>
								<i className='fa-solid fa-shirt text-lg' />
								Sewa Kostum
							</Button>
						</Link>
					</div>
				</div>
				<div
					className='flex flex-col md:flex-row items-center !justify-between'
					data-aos='fade-up'
					data-aos-delay='400'
				>
					<Typography
						as='a'
						href='#'
						variant='h6'
						className='text-gray-900'
					>
						Seni Budaya Telabang Samarinda
					</Typography>
					<div className='flex flex-row items-center gap-4 mt-4 md:mt-0'>
						<div className='flex gap-2'>
							<Link
								href={`mailto:${KONTAK.email}`}
								passHref
								target='_blank'
								rel='noopener noreferrer'
							>
								<IconButton
									size='sm'
									color='gray'
									variant='text'
								>
									<i className='fa-solid fa-envelope text-lg' />
								</IconButton>
							</Link>
							<Link
								href={`https://facebook.com/${KONTAK.facebook}`}
								passHref
								target='_blank'
								rel='noopener noreferrer'
							>
								<IconButton
									size='sm'
									color='gray'
									variant='text'
								>
									<i className='fa-brands fa-facebook text-lg' />
								</IconButton>
							</Link>
							<Link
								href={`https://instagram.com/${KONTAK.instagram.replace('@', '')}`}
								passHref
								target='_blank'
								rel='noopener noreferrer'
							>
								<IconButton
									size='sm'
									color='gray'
									variant='text'
								>
									<i className='fa-brands fa-instagram text-lg' />
								</IconButton>
							</Link>
							<Link
								href={`https://wa.me/${KONTAK.whatsapp}`}
								passHref
								target='_blank'
								rel='noopener noreferrer'
							>
								<IconButton
									size='sm'
									color='gray'
									variant='text'
								>
									<i className='fa-brands fa-whatsapp text-lg' />
								</IconButton>
							</Link>
						</div>
					</div>
				</div>
				<Typography
					variant='small'
					color='blue-gray'
					className='text-center mt-12 font-normal !text-gray-700'
					data-aos='fade-up'
					data-aos-delay='500'
				>
					&copy; {CURRENT_YEAR} Sanggar Seni Budaya Telabang Samarinda. All Rights Reserved.
				</Typography>
			</div>
		</footer>
	);
}

export default Footer;
