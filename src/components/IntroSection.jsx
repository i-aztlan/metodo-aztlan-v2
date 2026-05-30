import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const Highlight = ({ children }) => <span className="font-bold gradient-text-burgundy">{children}</span>;

const IntroSection = ({ isVisible }) => {
	return (
		<section id="intro" className="py-20 sm:py-24 font-main bg-secondary">
			<div className="container mx-auto px-4">
				<motion.div
					initial={{ opacity: 0, y: 50 }}
					animate={isVisible && isVisible.intro ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.8 }}
					className="max-w-3xl mx-auto text-center"
				>
					<MessageCircle className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-6 sm:mb-8 text-secondary-foreground" />
					<p className="text-xl sm:text-2xl lg:text-3xl text-secondary-foreground leading-relaxed">
						Una terapia basada en la psicología de <Highlight>C. G. Jung</Highlight> y el <Highlight>Cuarto Camino</Highlight>. <Highlight>4 encuentros al mes</Highlight> de <Highlight>50 minutos</Highlight>, por videoconferencia.
					</p>
				</motion.div>
			</div>
		</section>
	);
};

export default IntroSection;
