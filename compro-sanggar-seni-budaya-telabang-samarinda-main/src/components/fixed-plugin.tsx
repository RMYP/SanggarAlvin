'use client';
import { FaInstagram } from 'react-icons/fa6';
import { KONTAK } from '../../public/data/kontak';

import React from 'react';
import { Button as MTButton } from '@material-tailwind/react';
import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';

const Button = withDefaultHandlers(MTButton);

export function FixedPlugin() {
	return (
		<a
			href={`https://www.instagram.com/${KONTAK.instagram.replace('@', '')}`}
			target='_blank'
		>
			<Button
				color='white'
				size='sm'
				className='!fixed bottom-4 right-4 flex gap-1 pl-2 items-center border border-blue-gray-50'
			>
				<FaInstagram className='w-5 h-5' /> Sanggar Seni Budaya Telabang
			</Button>
		</a>
	);
}
