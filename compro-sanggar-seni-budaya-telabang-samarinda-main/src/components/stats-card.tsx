import { Card as MTCard, Typography as MTTypography } from '@material-tailwind/react';
import withDefaultHandlers from '@/util/ComponentWithDefaultHandlers';

const Card = withDefaultHandlers(MTCard);
const Typography = withDefaultHandlers(MTTypography);

interface StatsCardProps {
	count: string;
	title: string;
}

export function StatsCard({ count, title }: StatsCardProps) {
	return (
		<Card
			color='transparent'
			shadow={false}
		>
			<Typography
				variant='h1'
				className='font-bold'
				color='blue-gray'
			>
				{count}
			</Typography>
			<Typography
				variant='h6'
				color='blue-gray'
				className='mt-1 font-medium'
			>
				{title}
			</Typography>
		</Card>
	);
}

export default StatsCard;
