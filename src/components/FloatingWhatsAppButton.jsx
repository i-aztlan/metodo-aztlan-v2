import React from 'react';
import { motion } from 'framer-motion';

const WhatsAppIconOfficial = (props) => (
	<svg {...props} viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true" role="img">
		<path d="M90,43.841c0,24.213-19.787,43.841-44.159,43.841c-7.747,0-15.025-1.98-21.357-5.455L0,90l7.975-23.522   c-4.023-6.606-6.34-14.354-6.34-22.637C1.635,19.628,21.422,0,45.841,0C70.213,0,90,19.628,90,43.841z M45.841,6.988   c-20.484,0-37.146,16.535-37.146,36.853c0,8.08,2.564,15.534,7.036,21.625l-4.823,14.228l14.734-4.696   c5.893,4.1,12.828,6.495,20.201,6.495c20.484,0,37.146-16.535,37.146-36.853C82.987,23.523,66.325,6.988,45.841,6.988z    M68.129,53.938c-0.273-0.447-0.994-0.717-2.076-1.254c-1.084-0.537-6.41-3.138-7.4-3.495c-0.993-0.358-1.717-0.538-2.438,0.537   c-0.721,1.076-2.797,3.495-3.43,4.212c-0.632,0.719-1.263,0.809-2.347,0.271c-1.082-0.537-4.571-1.673-8.708-5.333   c-3.219-2.848-5.393-6.364-6.025-7.441c-0.631-1.075-0.066-1.656,0.475-2.191c0.488-0.482,1.084-1.255,1.625-1.882   c0.543-0.628,0.723-1.075,1.082-1.793c0.363-0.717,0.182-1.344-0.09-1.883c-0.27-0.537-2.438-5.825-3.34-8.052   c-0.902-2.227-1.803-1.922-2.438-1.922c-0.631,0-1.354-0.09-2.075-0.09c-0.722,0-1.896,0.269-2.889,1.344   c-0.992,1.076-3.789,3.676-3.789,8.963c0,5.288,3.879,10.397,4.422,11.113c0.541,0.716,7.49,11.92,18.5,16.223   C58.2,65.771,58.2,64.336,60.186,64.156c1.984-0.179,6.406-2.599,7.312-5.107C68.398,56.513,68.398,54.386,68.129,53.938z" />
	</svg>
);

const FloatingWhatsAppButton = ({ handleWhatsAppRedirect, isPromoVisible, bannerHeight }) => {
	const handleTrackedClick = () => {
		handleWhatsAppRedirect();
	};

	const MARGIN_ABOVE_BANNER = 16;
	const DEFAULT_BOTTOM_MARGIN = 100;

	// Calculamos la posición final en píxeles
	const bottomPosition = isPromoVisible ? bannerHeight + MARGIN_ABOVE_BANNER : DEFAULT_BOTTOM_MARGIN;

	return (
		<motion.div
			className="fixed right-6 z-50"
			initial={{ scale: 0, opacity: 0 }}
			animate={{
				scale: 1,
				opacity: 1,
				bottom: `${bottomPosition}px`
			}}
			transition={{
				// Transiciones personalizadas para cada propiedad
				scale: { delay: 1, type: 'spring', stiffness: 120 },
				opacity: { delay: 1 },
				bottom: { duration: 0.3, ease: 'easeInOut' } // Transición suave para la posición
			}}
			whileHover={{ scale: 1.1 }}
			whileTap={{ scale: 0.95 }}
		>
			<button
				onClick={handleTrackedClick}
				aria-label="Contactar por WhatsApp"
				className="w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] rounded-full flex items-center justify-center shadow-lg transition-colors duration-300"
			>
				<WhatsAppIconOfficial className="w-8 h-8 text-white" />
			</button>
		</motion.div>
	);
};

export default FloatingWhatsAppButton;
