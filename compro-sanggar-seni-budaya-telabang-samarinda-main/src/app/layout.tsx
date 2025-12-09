import './globals.css';
import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import { Layout, FixedPlugin } from '@/components';
import { IMAGE_PATH } from '../../public/data/image';

const roboto = Roboto({
	subsets: ['latin'],
	weight: ['300', '400', '500', '700', '900'],
	display: 'swap',
});

export const metadata: Metadata = {
	metadataBase: new URL('https://sanggar-seni-budaya-telabang.vercel.app'), // ubah URL production
	title: 'Sanggar Seni Budaya Telabang - Samarinda',
	description:
		'Sanggar Seni Budaya Telabang berdiri sejak 5 Januari 1990 sebagai wadah kreasi dan pelestarian seni tari dan musik tradisional Kalimantan Timur. Kami fokus pada peningkatan kualitas intelektual generasi muda, pengembangan kreativitas, dan pembangunan karakter yang beriman dan bertaqwa.',
	keywords: 'sanggar seni, tari tradisional, Kalimantan, Telabang, Samarinda, tari kreasi pedalaman, tari kreasi pesisir',
	openGraph: {
		title: 'Sanggar Seni Budaya Telabang - Samarinda',
		description: 'Pelestarian dan pengembangan tari tradisional Kalimantan, khususnya tari kreasi pedalaman dan pesisir sejak 1990.',
		images: [{ url: IMAGE_PATH.LOGO, alt: 'Sanggar Seni Budaya Telabang Logo' }],
		locale: 'id_ID',
		type: 'website',
	},
	robots: {
		index: true,
		follow: true,
	},
	authors: [{ name: 'Sanggar Seni Budaya Telabang' }],
	category: 'Seni dan Budaya',
	themeColor: '#f0ae2b',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang='en'>
			<head>
				<script
					defer
					data-site='YOUR_DOMAIN_HERE'
					src='https://api.nepcha.com/js/nepcha-analytics.js'
				></script>
				<link
					rel='shortcut icon'
					href={IMAGE_PATH.LOGO}
					type='image/png'
				/>
			</head>
			<body className={roboto.className}>
				<Layout>
					{children}
					<FixedPlugin />
				</Layout>
				<link
					rel='stylesheet'
					href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.2.1/css/all.min.css'
					integrity='sha512-MV7K8+y+gLIBoVD59lQIYicR65iaqukzvf/nwasF0nqhPay5w/9lJmVM2hMDcnK1OnMGCdVK+iQrJ7lzPJQd1w=='
					crossOrigin='anonymous'
					referrerPolicy='no-referrer'
				/>
			</body>
		</html>
	);
}
