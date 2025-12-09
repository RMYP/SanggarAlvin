'use client';

import { FaUserEdit, FaUserCog, FaUserTie } from 'react-icons/fa';
import { FaChalkboardUser, FaUser } from 'react-icons/fa6';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/autoplay';

import AOS from 'aos';
import 'aos/dist/aos.css';

// import './carousel.css'; // buat styling custom tilt

import { Typography as MTTypography } from '@material-tailwind/react';
import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';
import { ORGANIZATION_STRUCTURE } from '../../public/data/struktur';
import { useEffect } from 'react';

const Typography = withDefaultHandlers(MTTypography);

const chunkArray = (arr: string[], size: number): string[][] => {
	const chunks = [];
	for (let i = 0; i < arr.length; i += size) {
		chunks.push(arr.slice(i, i + size));
	}
	return chunks;
};

// Split jadi 2 slider
const mid = Math.ceil(ORGANIZATION_STRUCTURE.anggota.length / 2);
const atas = chunkArray(ORGANIZATION_STRUCTURE.anggota.slice(0, mid), 4);
const bawah = chunkArray(ORGANIZATION_STRUCTURE.anggota.slice(mid), 4);

const AnggotaCard = ({ nama }: { nama: string }) => (
	<div className='bg-gradient-to-br from-white to-telabang-gold/10 rounded-xl shadow-md p-5 text-center hover:shadow-lg hover:scale-105 transition-all duration-300 border-l-2 border-telabang-gold flex flex-col items-center justify-center h-full'>
		<div className='w-12 h-12 sm:w-16 sm:h-16 bg-telabang-gold/20 rounded-full mx-auto mb-2 sm:mb-3 flex items-center justify-center transform hover:rotate-6 transition-transform'>
			<FaUser className='text-telabang-gold text-lg sm:text-xl' />
		</div>
		<Typography
			variant='paragraph'
			className='text-gray-800 font-medium text-sm sm:text-base truncate w-full'
		>
			{nama}
		</Typography>
		<div className='w-8 sm:w-12 h-0.5 bg-telabang-gold mx-auto mt-1 sm:mt-2 rounded-full'></div>
	</div>
);

export function OrganizationStructure() {
	useEffect(() => {
		AOS.init({
			duration: 800,
			once: true,
		});
	});
	return (
		<section
			className='py-8 px-8 lg:py-20'
			id='struktur'
		>
			<div className='container mx-auto text-center'>
				<Typography
					variant='paragraph'
					className='text-center mb-2 text-telabang-gold text-sm font-bold'
				>
					STRUKTUR ORGANISASI
				</Typography>
				<Typography
					variant='h3'
					className='text-center text-blue-gray-900 text-3xl font-bold mb-8'
				>
					Pengurus Sanggar Seni Budaya Telabang
				</Typography>

				{/* Bagian untuk menampilkan pengurus inti */}
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12'>
					{/* Pembina */}
					<div
						className='bg-white rounded-xl shadow-lg p-6 transform transition-transform hover:scale-105 border-t-4 border-telabang-red'
						data-aos='fade-up'
						data-aos-delay='100'
					>
						<div className='w-24 h-24 bg-telabang-red/20 rounded-full mx-auto mb-4 flex items-center justify-center'>
							<span className='text-telabang-red text-4xl'>
								<FaChalkboardUser />
							</span>
						</div>
						<Typography
							variant='h5'
							className='mb-1 text-blue-gray-900'
						>
							Pembina
						</Typography>
						<Typography
							variant='paragraph'
							className='text-blue-gray-700 font-medium'
						>
							{ORGANIZATION_STRUCTURE.pembina}
						</Typography>
					</div>

					{/* Ketua */}
					<div
						className='bg-white rounded-xl shadow-lg p-6 transform transition-transform hover:scale-105 border-t-4 border-telabang-gold'
						data-aos='fade-up'
						data-aos-delay='200'
					>
						<div className='w-24 h-24 bg-telabang-gold/20 rounded-full mx-auto mb-4 flex items-center justify-center'>
							<span className='text-telabang-gold text-4xl'>
								<FaUserTie />
							</span>
						</div>
						<Typography
							variant='h5'
							className='mb-1 text-blue-gray-900'
						>
							Ketua
						</Typography>
						<Typography
							variant='paragraph'
							className='text-blue-gray-700 font-medium'
						>
							{ORGANIZATION_STRUCTURE.ketua}
						</Typography>
					</div>

					{/* Sekretaris */}
					<div
						className='bg-white rounded-xl shadow-lg p-6 transform transition-transform hover:scale-105 border-t-4 border-telabang-green'
						data-aos='fade-up'
						data-aos-delay='300'
					>
						<div className='w-24 h-24 bg-telabang-green/20 rounded-full mx-auto mb-4 flex items-center justify-center'>
							<span className='text-telabang-green text-4xl'>
								<FaUserEdit />
							</span>
						</div>
						<Typography
							variant='h5'
							className='mb-1 text-blue-gray-900'
						>
							Sekretaris
						</Typography>
						<Typography
							variant='paragraph'
							className='text-blue-gray-700 font-medium'
						>
							{ORGANIZATION_STRUCTURE.sekretaris}
						</Typography>
					</div>

					{/* Bendahara */}
					<div
						className='bg-white rounded-xl shadow-lg p-6 transform transition-transform hover:scale-105 border-t-4 border-telabang-black'
						data-aos='fade-up'
						data-aos-delay='400'
					>
						<div className='w-24 h-24 bg-telabang-black/20 rounded-full mx-auto mb-4 flex items-center justify-center'>
							<span className='text-telabang-black text-4xl'>
								<FaUserCog />
							</span>
						</div>
						<Typography
							variant='h5'
							className='mb-1 text-blue-gray-900'
						>
							Bendahara
						</Typography>
						<Typography
							variant='paragraph'
							className='text-blue-gray-700 font-medium'
						>
							{ORGANIZATION_STRUCTURE.bendahara}
						</Typography>
					</div>
				</div>

				{/* Bagian untuk menampilkan anggota */}
				<Typography
					variant='h4'
					className='text-center text-blue-gray-800 text-2xl font-bold mb-6'
				>
					Anggota
				</Typography>

				<div className='w-full mx-auto py-10 space-y-10'>
					{/* Slider Atas */}
					<Swiper
						modules={[Autoplay]}
						autoplay={{
							delay: 2500,
							disableOnInteraction: false,
						}}
						speed={1000}
						loop={true}
						slidesPerView={1}
						spaceBetween={30}
					>
						{atas.map((group, i) => (
							<SwiperSlide key={`atas-${i}`}>
								<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 px-2'>
									{group.map((nama, j) => (
										<AnggotaCard
											key={j}
											nama={nama}
										/>
									))}
								</div>
							</SwiperSlide>
						))}
					</Swiper>

					{/* Slider Bawah */}
					<Swiper
						modules={[Autoplay]}
						autoplay={{
							delay: 3200, // beda delay agar terasa beda gerak
							disableOnInteraction: false,
						}}
						speed={1200}
						loop={true}
						slidesPerView={1}
						spaceBetween={30}
					>
						{bawah.map((group, i) => (
							<SwiperSlide key={`bawah-${i}`}>
								<div className='grid grid-cols-2 md:grid-cols-4 gap-6 px-2'>
									{group.map((nama, j) => (
										<AnggotaCard
											key={j}
											nama={nama}
										/>
									))}
								</div>
							</SwiperSlide>
						))}
					</Swiper>
				</div>
			</div>
		</section>
	);
}

export default OrganizationStructure;
