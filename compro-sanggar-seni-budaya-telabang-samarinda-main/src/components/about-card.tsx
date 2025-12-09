import { Card as MTCard, CardBody as MTCardBody, Typography as MTTypography, Button as MTButton } from '@material-tailwind/react';

import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';

const Card = withDefaultHandlers(MTCard);
const CardBody = withDefaultHandlers(MTCardBody);
const Typography = withDefaultHandlers(MTTypography);
const Button = withDefaultHandlers(MTButton);

interface AboutCardProp {
	title: string;
	subTitle?: string;
	description: string;
}

export function AboutCard({ title, description, subTitle }: AboutCardProp) {
	return (
		<Card
			shadow={false}
			className='h-full'
		>
			<CardBody className='p-5 flex flex-col justify-between items-center rounded-2xl bg-gray-900 h-full'>
				<div className='flex flex-col items-center'>
					{subTitle && (
						<Typography
							variant='h6'
							className='mb-4 text-center'
							color='white'
						>
							{subTitle}
						</Typography>
					)}
					<Typography
						variant='h4'
						className='text-center font-bold text-telabang-gold border-b-2 border-telabang-gold pb-2 mb-4 inline-block'
						color='white'
					>
						{title}
					</Typography>
				</div>
				<div className='flex-1 flex items-start justify-center w-full'>
					<Typography
						color='white'
						className='text-base w-full lg:w-8/12 text-center font-normal leading-relaxed p-4 rounded-lg shadow-inner'
					>
						{description}
					</Typography>
				</div>
			</CardBody>
		</Card>
	);
}

export default AboutCard;
