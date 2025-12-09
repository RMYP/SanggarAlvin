'use client';

import { Tabs } from '@material-tailwind/react';
import { TabsHeader as MTTabsHeader, Tab as MTTab, Button as MTButton } from '@material-tailwind/react';
import { Typography as MTTypography } from '@material-tailwind/react';
import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';
import { JADWAL } from '../../public/data/jadwal';
import Link from 'next/link';
import React from 'react';
import { CalendarDaysIcon, CheckIcon, ClockIcon, DocumentTextIcon, InformationCircleIcon, MapPinIcon, UserGroupIcon } from '@heroicons/react/24/solid';

const Typography = withDefaultHandlers(MTTypography);
const TabsHeader = withDefaultHandlers(MTTabsHeader);
const Tab = withDefaultHandlers(MTTab);
const Button = withDefaultHandlers(MTButton);

export function EventContent() {
	const [activeTab, setActiveTab] = React.useState('Jadwal');

	const jadwalContent = {
		Jadwal: (
			<div className='bg-white rounded-xl shadow-md p-6 mb-6 hover:shadow-lg transition-shadow duration-300'>
				<div className='flex items-center mb-4'>
					<CalendarDaysIcon className='h-7 w-7 text-orange-600 mr-3' />
					<h3 className='text-2xl font-bold text-orange-600'>Jadwal Latihan</h3>
				</div>
				<p className='text-gray-600 mb-5 italic'>&ldquo;Konsistensi dalam latihan adalah kunci untuk menguasai seni tari tradisional&rdquo;</p>
				<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
					<div className='bg-orange-50 p-5 rounded-lg border border-orange-100 hover:border-orange-300 transition-colors duration-300 transform hover:-translate-y-1 hover:shadow-md'>
						<div className='flex items-center mb-3'>
							<h4 className='text-lg font-semibold text-orange-800'>Hari Latihan</h4>
						</div>
						<div className='space-y-3'>
							<div className='flex items-start'>
								<div className='bg-orange-200 rounded-full p-1 mr-3 mt-1'>
									<CheckIcon className='h-4 w-4 text-orange-700' />
								</div>
								<p>
									<span className='font-medium text-orange-900'>Latihan Rutin:</span> <br />
									<span className='text-gray-700'>{JADWAL.hariLatihan.rutin}</span>
								</p>
							</div>
							<div className='flex items-start'>
								<div className='bg-orange-200 rounded-full p-1 mr-3 mt-1'>
									<CheckIcon className='h-4 w-4 text-orange-700' />
								</div>
								<p>
									<span className='font-medium text-orange-900'>Hari Lainnya:</span> <br />
									<span className='text-gray-700'>{JADWAL.hariLatihan.fleksibel}</span>
								</p>
							</div>
						</div>
					</div>
					<div className='bg-orange-50 p-5 rounded-lg border border-orange-100 hover:border-orange-300 transition-colors duration-300 transform hover:-translate-y-1 hover:shadow-md'>
						<div className='flex items-center mb-3'>
							<h4 className='text-lg font-semibold text-orange-800'>Jam Latihan</h4>
						</div>
						<div className='space-y-3'>
							<div className='flex items-start'>
								<div className='bg-orange-200 rounded-full p-1 mr-3 mt-1'>
									<ClockIcon className='h-4 w-4 text-orange-700' />
								</div>
								<p>
									<span className='font-medium text-orange-900'>Jumat:</span> <br />
									<span className='text-gray-700'>{JADWAL.jamLatihan.jumat}</span>
								</p>
							</div>
							<div className='flex items-start'>
								<div className='bg-orange-200 rounded-full p-1 mr-3 mt-1'>
									<ClockIcon className='h-4 w-4 text-orange-700' />
								</div>
								<p>
									<span className='font-medium text-orange-900'>Hari Lainnya:</span> <br />
									<span className='text-gray-700'>{JADWAL.jamLatihan.hariLainnya}</span>
								</p>
							</div>
						</div>
					</div>
				</div>
				<div className='mt-5 p-4 bg-blue-50 rounded-lg border border-blue-100'>
					<div className='flex items-start'>
						<InformationCircleIcon className='h-6 w-6 text-blue-500 mr-2 flex-shrink-0 mt-0.5' />
						<p className='text-sm text-blue-800'>
							<span className='font-semibold'>Catatan:</span> {JADWAL.catatan}
						</p>
					</div>
				</div>
			</div>
		),
		Lokasi: (
			<div className='bg-white rounded-xl shadow-md p-6 mb-6'>
				<h3 className='text-2xl font-bold text-orange-600 mb-4'>Lokasi Kegiatan</h3>
				<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
					<div className='bg-orange-50 p-5 rounded-lg border border-orange-100 transition-all hover:shadow-md'>
						<h4 className='text-lg font-semibold text-orange-800 mb-2 flex items-center'>
							<DocumentTextIcon className='h-5 w-5 mr-2 text-orange-600' />
							Sekretariat
						</h4>
						<p className='mb-4 text-gray-700'>{JADWAL.sekretariat.alamat}</p>
						<Link
							href={JADWAL.sekretariat.maps}
							target='_blank'
						>
							<Button className='bg-orange-500 hover:bg-orange-600 flex items-center gap-2 transition-all transform hover:translate-y-[-2px]'>
								<MapPinIcon className='h-5 w-5' />
								Lihat di Google Maps
							</Button>
						</Link>
					</div>
					<div className='bg-orange-50 p-5 rounded-lg border border-orange-100 transition-all hover:shadow-md'>
						<h4 className='text-lg font-semibold text-orange-800 mb-2 flex items-center'>
							<UserGroupIcon className='h-5 w-5 mr-2 text-orange-600' />
							Tempat Latihan
						</h4>
						<p className='mb-3 text-gray-700'>{JADWAL.tempatLatihan}</p>
						<div className='mt-2 bg-white p-3 rounded-lg border border-orange-200'>
							<p className='text-sm text-gray-600 italic'>
								<span className='font-semibold text-orange-700'>Fasilitas:</span> Ruang latihan luas, peralatan musik lengkap, dan area ganti pakaian
							</p>
						</div>
					</div>
				</div>
				<div className='mt-6'>
					<div className='bg-blue-50 p-4 rounded-lg border border-blue-100 mb-4'>
						<h4 className='text-md font-semibold text-blue-800 flex items-center'>
							<InformationCircleIcon className='h-5 w-5 mr-2 text-blue-600' />
							Petunjuk Arah
						</h4>
						<p className='text-sm text-gray-700'>
							Lokasi sekretariat berada di kawasan perumahan Puspita Bengkuring, dekat dengan Universitas Mulawarman. Anda dapat menggunakan transportasi umum atau ojek online untuk mencapai lokasi.
						</p>
					</div>
					<div className='h-80 w-full rounded-lg overflow-hidden border border-gray-200 shadow-md'>
						<iframe
							src={JADWAL.sekretariat.mapsEmbed}
							width='100%'
							height='100%'
							style={{ border: 0 }}
							allowFullScreen
							loading='lazy'
							referrerPolicy='no-referrer-when-downgrade'
							title='Lokasi Sekretariat Sanggar Seni Budaya Telabang'
						></iframe>
					</div>
				</div>
			</div>
		),
	};

	return (
		<section
			className='py-8 px-8 lg:py-20'
			id='jadwal'
		>
			<Typography
				variant='paragraph'
				className='text-center mb-2 text-telabang-gold text-sm font-bold'
			>
				Jadwal Kegiatan
			</Typography>
			<Typography
				variant='h3'
				className='text-center text-blue-gray-900 text-3xl font-bold mb-4'
			>
				Jadwal Latihan & Lokasi
			</Typography>
			<Tabs
				value={activeTab}
				onChange={(value: string) => {
					if (typeof value === 'string') {
						setActiveTab(value);
					}
				}}
				className='mb-8'
			>
				<div className='w-full flex mb-8 flex-col items-center'>
					<TabsHeader className='h-12 w-full max-w-xl bg-orange-50 rounded-full p-1.5 shadow-md border border-orange-200 backdrop-blur-sm transition-all duration-300 z-10'>
						<Tab
							value='Jadwal'
							className={`font-medium text-sm md:text-base rounded-full transition-all duration-300 flex items-center justify-center gap-2 w-1/2 ${
								activeTab === 'Jadwal' ? 'bg-telabang-gold text-black shadow-md font-semibold px-4' : 'text-gray-700 hover:text-telabang-gold hover:bg-orange-100'
							}`}
							onClick={() => setActiveTab('Jadwal')}
						>
							<div className='flex items-center justify-center gap-1.5 w-full px-2'>
								<CalendarDaysIcon className='h-4 w-4' />
								<span className='whitespace-nowrap'>Jadwal Latihan</span>
							</div>
						</Tab>
						<Tab
							value='Lokasi'
							className={`font-medium text-sm md:text-base rounded-full transition-all duration-300 flex items-center justify-center gap-2 w-1/2 ${
								activeTab === 'Lokasi' ? 'bg-telabang-gold text-black shadow-md font-semibold px-4' : 'text-gray-700 hover:text-telabang-gold hover:bg-orange-100'
							}`}
							onClick={() => setActiveTab('Lokasi')}
						>
							<div className='flex items-center justify-center gap-1.5 w-full px-2'>
								<MapPinIcon className='h-4 w-4' />
								<span className='whitespace-nowrap'>Lokasi</span>
							</div>
						</Tab>
					</TabsHeader>
				</div>
			</Tabs>
			<div className='mx-auto container'>{jadwalContent[activeTab as keyof typeof jadwalContent]}</div>
		</section>
	);
}

export default EventContent;
