'use client';

import React, { useEffect, useState } from 'react';

import { Typography as MTTypography, Accordion as MTAccordion, AccordionHeader as MTAccordionHeader, AccordionBody as MTAccordionBody } from '@material-tailwind/react';
import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';
import { FAQS } from '../../public/data/faq';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Typography = withDefaultHandlers(MTTypography);
const Accordion = withDefaultHandlers(MTAccordion);
const AccordionHeader = withDefaultHandlers(MTAccordionHeader);
const AccordionBody = withDefaultHandlers(MTAccordionBody);

export function Faq() {
	const [open, setOpen] = useState(0);
	const handleOpen = (value: number) => setOpen(open === value ? 0 : value);

	useEffect(() => {
		AOS.init({
			duration: 800,
			once: true,
		});
	});

	return (
		<section
			className='py-8 px-8 lg:py-20'
			id='faq'
		>
			<div className='container mx-auto'>
				<div className='text-center'>
					<Typography
						variant='h1'
						className='mb-4 text-telabang-gold'
					>
						Pertanyaan yang Sering Diajukan
					</Typography>
					<Typography
						variant='lead'
						className='mx-auto mb-24 lg:w-3/5 !text-gray-600'
					>
						Selamat datang di bagian FAQ Sanggar Seni Budaya Telabang Samarinda. Kami menyediakan informasi untuk menjawab pertanyaan umum tentang sanggar kami, kegiatan, prestasi, dan cara bergabung
						dengan komunitas seni budaya kami.
					</Typography>
				</div>

				<div className='mx-auto lg:max-w-screen-lg lg:px-20'>
					{FAQS.map(({ title, desc }, key) => (
						<Accordion
							key={key}
							open={open === key + 1}
							onClick={() => handleOpen(key + 1)}
							data-aos='fade-up'
							data-aos-delay={`${key * 100}`}
						>
							<AccordionHeader className='text-left text-gray-900'>{title}</AccordionHeader>
							<AccordionBody>
								<Typography
									color='blue-gray'
									className='font-normal text-gray-500'
								>
									{desc}
								</Typography>
							</AccordionBody>
						</Accordion>
					))}
				</div>
			</div>
		</section>
	);
}

export default Faq;
