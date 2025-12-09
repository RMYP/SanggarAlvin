'use client';

import { useState, useEffect } from 'react';
import { Typography as MTTypography, Card as MTCard, CardBody as MTCardBody, Select as MTSelect, Option as MTOption } from '@material-tailwind/react';
import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';
import { PRESTASI } from '../../../public/data/prestasi';
import { TrophyIcon, CalendarDaysIcon, FunnelIcon } from '@heroicons/react/24/solid';

import AOS from 'aos';
import 'aos/dist/aos.css';

const Typography = withDefaultHandlers(MTTypography);
const Card = withDefaultHandlers(MTCard);
const CardBody = withDefaultHandlers(MTCardBody);
const Select = withDefaultHandlers(MTSelect);
const Option = withDefaultHandlers(MTOption);

// Mendapatkan tahun unik dari data prestasi
const getUniqueYears = () => {
	const years = PRESTASI.map((item) => item.tahun);
	const uniqueYearsSet = new Set(years);
	const uniqueYearsArray = Array.from(uniqueYearsSet);
	return uniqueYearsArray.sort((a, b) => parseInt(b) - parseInt(a));
};

export default function PrestasiPage() {
	const uniqueYears = getUniqueYears();
	const [activeTab, setActiveTab] = useState('semua tahun');

	useEffect(() => {
		AOS.init({
			duration: 800,
			once: true,
		});
	});

	const filteredPrestasi = activeTab === 'semua tahun' ? PRESTASI : PRESTASI.filter((item) => item.tahun === activeTab);
	const handleTabChange = (value: string) => {
		setActiveTab(value);
	};

	return (
		<div className='min-h-screen bg-gray-50'>
			{/* Header */}
			<div className='relative py-24 px-8 overflow-hidden'>
				<div className='absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/10 z-10'></div>
				<div className="absolute inset-0 bg-[url('/image/hero.png')] bg-cover bg-center bg-no-repeat">
					<div className='absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gray-50 to-transparent'></div>
				</div>
				<div className='container mx-auto relative z-20'>
					<Typography
						variant='h1'
						className='text-white text-4xl md:text-5xl font-bold mb-4'
					>
						Prestasi Sanggar Seni Telabang
					</Typography>
					<Typography className='text-white/90 text-lg max-w-3xl'>
						Perjalanan prestasi dan penghargaan yang telah diraih oleh Sanggar Seni Budaya Telabang dalam melestarikan dan mengembangkan seni budaya Kalimantan Timur.
					</Typography>
				</div>
				<div className='absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gray-50 to-transparent'></div>
			</div>

			{/* Content */}
			<div className='container mx-auto px-8 py-16 -mt-10 relative z-20'>
				<Card className='shadow-lg border-0'>
					<CardBody className='p-6'>
						<div className='flex items-center mb-8'>
							<TrophyIcon className='h-8 w-8 text-orange-500 mr-3' />
							<Typography
								variant='h3'
								color='blue-gray'
								className='font-bold'
							>
								Pencapaian Sanggar Seni Telabang
							</Typography>
						</div>

						<div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6'>
							<div className='flex items-center gap-2'>
								<FunnelIcon className='h-5 w-5 text-orange-500' />
								<Typography
									color='blue-gray'
									className='font-medium'
								>
									Filter berdasarkan tahun:
								</Typography>
							</div>

							<div className='w-full md:w-72'>
								<Select
									value={activeTab}
									onChange={(value: string) => value && handleTabChange(value)}
									color='orange'
									className='bg-white rounded-lg shadow-sm border border-orange-100 hover:border-orange-200 transition-all focus:!border-t-orange-500'
									labelProps={{
										className: 'before:content-none after:content-none text-sm text-gray-600',
									}}
									containerProps={{
										className: 'min-w-[200px]',
									}}
									menuProps={{
										className: 'p-1',
									}}
									animate={{
										mount: { y: 0, opacity: 1 },
										unmount: { y: -20, opacity: 0 },
									}}
									selected={() => (
										<div className='flex items-center gap-2'>
											<CalendarDaysIcon className='h-4 w-4 text-orange-500' />
											{activeTab}
										</div>
									)}
								>
									<Option
										value='semua tahun'
										className={`flex items-center gap-2 hover:bg-orange-50 ${activeTab === 'semua tahun' ? 'bg-orange-50' : ''}`}
										selected={activeTab === 'semua tahun'}
									>
										<div className='flex items-center gap-2'>
											<TrophyIcon className={`h-4 w-4 ${activeTab === 'semua tahun' ? 'text-orange-600' : 'text-orange-500'}`} />
											Semua Tahun
										</div>
									</Option>
									{uniqueYears.length > 0 ? (
										uniqueYears.map((year) => (
											<Option
												key={year}
												value={year}
												className={`flex items-center gap-2 hover:bg-orange-50 ${activeTab === year ? 'bg-orange-50' : ''}`}
												selected={activeTab === year}
											>
												<div className='flex items-center gap-2'>
													<CalendarDaysIcon className={`h-4 w-4 ${activeTab === year ? 'text-orange-600' : 'text-orange-500'}`} />
													{year}
												</div>
											</Option>
										))
									) : (
										<Option
											value=''
											disabled
											className='text-gray-400 italic'
										>
											Tidak ada data tahun tersedia
										</Option>
									)}
								</Select>
							</div>
						</div>

						<div className='py-6'>
							<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
								{filteredPrestasi.map((prestasi, index) => (
									<div
										key={index}
										className='bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-orange-200 relative overflow-hidden group'
										data-aos='fade-up'
										data-aos-delay={`${index * 100}`}
									>
										<div className='absolute -right-4 -top-4 bg-orange-500/10 w-16 h-16 rounded-full group-hover:scale-110 transition-all duration-300'></div>
										<Typography
											variant='h6'
											color='orange'
											className='mb-2 flex items-center'
										>
											<TrophyIcon className='h-5 w-5 mr-2' />
											<span className='mr-2'>Prestasi</span>
											<span className='bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full'>{prestasi.tahun}</span>
										</Typography>
										<Typography className='font-bold text-lg text-blue-gray-800'>{prestasi.judul}</Typography>
										<div className='absolute bottom-2 right-2 opacity-10'>
											<TrophyIcon className='h-12 w-12 text-orange-900' />
										</div>
									</div>
								))}
							</div>
						</div>
					</CardBody>
				</Card>

				<div className='mt-16 text-center'>
					<Typography
						variant='h4'
						color='blue-gray'
						className='mb-4'
					>
						Terus Berinovasi dan Berprestasi
					</Typography>
					<Typography className='text-gray-600 max-w-2xl mx-auto'>
						Sanggar Seni Budaya Telabang berkomitmen untuk terus mengembangkan dan melestarikan seni budaya Kalimantan Timur melalui berbagai karya dan penampilan yang berkualitas.
					</Typography>
				</div>
			</div>
		</div>
	);
}
