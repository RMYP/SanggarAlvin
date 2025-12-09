'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination, Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import { KARYA } from '../../public/data/karya';

export default function KaryaCarousel() {
	return (
		<div className='w-full max-w-7xl mx-auto my-10 px-4 flex justify-center overflow-hidden'>
			<div className='w-full md:w-11/12 lg:w-full relative'>
				<Swiper
					modules={[EffectCoverflow, Navigation, Pagination, Scrollbar]}
					effect='coverflow'
					grabCursor={true}
					centeredSlides={true}
					slidesPerView='auto'
					loop={true}
					coverflowEffect={{
						rotate: 0,
						stretch: 0,
						depth: 150,
						modifier: 2.5,
						slideShadows: true,
					}}
					navigation={true}
					pagination={{ clickable: true }}
					scrollbar={{ draggable: true }}
					className='w-full'
				>
					{/* Tari Pedalaman */}
					{KARYA.tariPedalaman.map((tari, index) => (
						<SwiperSlide
							key={`pedalaman-${index}`}
							className='bg-black/90 rounded-xl overflow-hidden max-w-md'
						>
							<div className='relative h-[300px] md:h-[400px]'>
								<iframe
									className='w-full h-full object-cover'
									src={tari.videoUrl.replace('watch?v=', 'embed/')}
									title={tari.nama}
									allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
									allowFullScreen
								></iframe>
								<div className='absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4'>
									<h3 className='text-white text-lg md:text-2xl font-bold'>{tari.nama}</h3>
									<p className='text-gray-300 text-sm'>Tari Tradisional Pedalaman Kalimantan Timur</p>
								</div>
							</div>
						</SwiperSlide>
					))}

					{/* Tari Pesisir */}
					{KARYA.tariPesisir.map((tari, index) => (
						<SwiperSlide
							key={`pesisir-${index}`}
							className='bg-black/90 rounded-xl overflow-hidden max-w-md'
						>
							<div className='relative h-[300px] md:h-[400px]'>
								<iframe
									className='w-full h-full object-cover'
									src={tari.videoUrl.replace('watch?v=', 'embed/')}
									title={tari.nama}
									allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
									allowFullScreen
								></iframe>
								<div className='absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4'>
									<h3 className='text-white text-lg md:text-2xl font-bold'>{tari.nama}</h3>
									<p className='text-gray-300 text-sm'>Tari Tradisional Pesisir Kalimantan Timur</p>
								</div>
							</div>
						</SwiperSlide>
					))}

					{/* Karya Musik */}
					{KARYA.karyaMusik.map((musik, index) => (
						<SwiperSlide
							key={`musik-${index}`}
							className='bg-black/90 rounded-xl overflow-hidden max-w-md'
						>
							<div className='relative h-[300px] md:h-[400px]'>
								<iframe
									className='w-full h-full object-cover'
									src={musik.videoUrl.replace('watch?v=', 'embed/')}
									title={musik.nama}
									allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
									allowFullScreen
								></iframe>
								<div className='absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-4'>
									<h3 className='text-white text-lg md:text-2xl font-bold'>{musik.nama}</h3>
									<p className='text-gray-300 text-sm'>Karya Musik Tradisional Kalimantan Timur</p>
								</div>
							</div>
						</SwiperSlide>
					))}
				</Swiper>
			</div>
		</div>
	);
}
