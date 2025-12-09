// components
import { Navbar, Footer } from '@/components';

// sections
import Hero from './hero';
import OrganizationStructure from './organization-structure';
import Karya from './karya';
import AboutUs from './about-us';
import OurStats from './our-stats';
import EventContent from './event-content';
import Faq from './faq';

export default function Portfolio() {
	return (
		<>
			<Navbar />
			<Hero />
			<AboutUs />
			<OrganizationStructure />
			<Karya />
			<OurStats />
			<EventContent />
			<Faq />
			<Footer />
		</>
	);
}
