import React from 'react';

// Higher-order function to handle common event handlers and props merging
const withDefaultHandlers = <P extends object>(Component: React.ComponentType<P>) => {
	const EnhancedComponent = ({ children, ...props }: { children?: React.ReactNode; [key: string]: any }) => {
		const defaultEventHandlers = {
			onResize: (e: React.SyntheticEvent) => {},
			onResizeCapture: (e: React.SyntheticEvent) => {},
			onPointerEnterCapture: (e: React.SyntheticEvent) => {},
			onPointerLeaveCapture: (e: React.SyntheticEvent) => {},
		};

		const mergedProps = { ...defaultEventHandlers, ...props } as P;

		return React.createElement(Component, mergedProps, children);
	};

	EnhancedComponent.displayName = `withDefaultHandlers(${Component.displayName || Component.name || 'Component'})`;

	return EnhancedComponent;
};

export default withDefaultHandlers;
