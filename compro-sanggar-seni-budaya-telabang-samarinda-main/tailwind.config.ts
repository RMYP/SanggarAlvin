import type { Config } from 'tailwindcss';
const withMT = require('@material-tailwind/react/utils/withMT');

const config: Config = withMT({
	content: ['./src/app/**/*.{js,ts,jsx,tsx,mdx}', './src/components/**/*.{js,ts,jsx,tsx,mdx}'],
	theme: {
		extend: {
			colors: {
				telabang: {
					gold: '#f0ae2b',
					red: '#E02A1F',
					green: '#7CB82E',
					black: '#000000',
				},
			},
		},
	},
	plugins: [],
});

export default config;
