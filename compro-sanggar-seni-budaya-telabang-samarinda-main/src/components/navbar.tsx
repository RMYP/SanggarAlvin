import React from 'react';
import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';
import { Collapse } from '@material-tailwind/react';
import { RectangleStackIcon, XMarkIcon, Bars3Icon, UserGroupIcon, InformationCircleIcon, TrophyIcon, ClockIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';
import { IMAGE_PATH } from '../../public/data/image';

import { IconButton as MTIconButton, Typography as MTTypography, Navbar as MTNavbarComponent } from '@material-tailwind/react';

const IconButton = withDefaultHandlers(MTIconButton);
const Typography = withDefaultHandlers(MTTypography);
const MTNavbar = withDefaultHandlers(MTNavbarComponent);

interface NavItemProps {
	children: React.ReactNode;
	href?: string;
	id?: string;
}

function NavItem({ children, href, id }: NavItemProps) {
	return (
		<li>
			<Typography
				as='a'
				href={href || `#${id}`}
				target={href ? '_blank' : '_self'}
				variant='paragraph'
				className='flex items-center gap-2 font-medium'
			>
				{children}
			</Typography>
		</li>
	);
}

type NavMenuItem = {
	name: string;
	icon: React.ElementType;
	id: string;
	href?: string;
};

const NAV_MENU: NavMenuItem[] = [
	{
		name: 'About Us',
		icon: InformationCircleIcon,
		id: 'about-us',
	},
	{
		name: 'Struktur',
		icon: UserGroupIcon,
		id: 'struktur',
	},
	{
		name: 'Karya',
		icon: RectangleStackIcon,
		id: 'karya',
	},
	{
		name: 'Prestasi',
		icon: TrophyIcon,
		id: 'prestasi',
	},
	{
		name: 'Jadwal',
		icon: ClockIcon,
		id: 'jadwal',
	},
	{
		name: 'FAQ',
		icon: ChatBubbleLeftRightIcon,
		id: 'faq',
	},
];

export function Navbar() {
	const [open, setOpen] = React.useState(false);
	const [isScrolling, setIsScrolling] = React.useState(false);

	const handleOpen = () => setOpen((cur) => !cur);

	React.useEffect(() => {
		window.addEventListener('resize', () => window.innerWidth >= 960 && setOpen(false));
	}, []);

	React.useEffect(() => {
		function handleScroll() {
			if (window.scrollY > 0) {
				setIsScrolling(true);
			} else {
				setIsScrolling(false);
			}
		}

		window.addEventListener('scroll', handleScroll);

		return () => window.removeEventListener('scroll', handleScroll);
	}, []);

	return (
		<MTNavbar
			shadow={false}
			fullWidth
			blurred={false}
			color={isScrolling ? 'white' : 'transparent'}
			className='fixed top-0 z-50 border-0'
		>
			<div className='container mx-auto flex items-center justify-between'>
				<div className={`text-lg font-bold ${isScrolling ? 'text-blue-gray-900' : 'text-white'}`}>
					<div className='flex items-center gap-2'>
						<Image
							src={IMAGE_PATH.LOGO}
							alt='Sanggar Seni Budaya Telabang Samarinda'
							width={32}
							height={32}
							className='h-8 w-auto'
						/>
						Sanggar Seni Telabang
					</div>
				</div>
				<ul className={`ml-10 hidden items-center gap-6 lg:flex ${isScrolling ? 'text-gray-900' : 'text-white'}`}>
					{NAV_MENU.map(({ name, icon: Icon, href, id }) => {
						const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
							if (id && !href) {
								e.preventDefault();
								const element = document.getElementById(id);
								if (element) {
									element.scrollIntoView({ behavior: 'smooth' });
								}
							}
						};

						return (
							<li key={name}>
								<a
									href={href || `#${id}`}
									onClick={handleClick}
									className='flex items-center gap-2'
								>
									<Icon className='h-5 w-5' />
									<span>{name}</span>
								</a>
							</li>
						);
					})}
				</ul>
				<IconButton
					variant='text'
					color={isScrolling ? 'gray' : 'white'}
					onClick={handleOpen}
					className='ml-auto inline-block lg:hidden'
				>
					{open ? (
						<XMarkIcon
							strokeWidth={2}
							className='h-6 w-6'
						/>
					) : (
						<Bars3Icon
							strokeWidth={2}
							className='h-6 w-6'
						/>
					)}
				</IconButton>
			</div>
			<Collapse open={open}>
				<div className='container mx-auto mt-4 rounded-lg bg-white px-6 py-5'>
					<ul className='flex flex-col gap-4 text-gray-900'>
						{NAV_MENU.map(({ name, icon: Icon, href, id }) => (
							<NavItem
								key={name}
								href={href}
								id={id}
							>
								<Icon className='h-5 w-5' />
								{name}
							</NavItem>
						))}
					</ul>
				</div>
			</Collapse>
		</MTNavbar>
	);
}

export default Navbar;
