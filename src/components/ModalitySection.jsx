import { motion } from 'framer-motion';
import { CalendarDays, Clock, Video, User } from 'lucide-react';

const items = [
	{ icon: User, title: 'Modalidad Individual' },
	{ icon: CalendarDays, title: '4 encuentros al mes' },
	{ icon: Clock, title: '50 minutos' },
	{ icon: Video, title: 'Por video conferencia' }
];

const ModalitySection = ({ isVisible }) => {
	return (
		<section id="modalidad" className="py-16 sm:py-20 font-main bg-secondary">
			<div className="container mx-auto px-4">
				<motion.div
					initial={{ opacity: 0, y: 50 }}
					animate={isVisible && isVisible.modalidad ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.8 }}
					className="text-center mb-12 sm:mb-16 max-w-4xl mx-auto"
				>
					<Video className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 text-secondary-foreground" />
					<h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-secondary-foreground mb-4 sm:mb-6">
						<span className="gradient-text-burgundy">Modalidad</span> de la Terapia
					</h2>
				</motion.div>

				<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 max-w-6xl mx-auto">
					{items.map((item, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 50 }}
							animate={isVisible && isVisible.modalidad ? { opacity: 1, y: 0 } : {}}
							transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
							className="bg-transparent p-5 sm:p-8 rounded-2xl border-2 border-secondary-foreground/30 flex flex-row sm:flex-col items-center text-left sm:text-center gap-4 sm:gap-0 hover:border-secondary-foreground transition-colors duration-300"
						>
							<item.icon className="w-9 h-9 sm:w-12 sm:h-12 icon-gradient-burgundy flex-shrink-0 sm:mb-4 lg:mb-5" />
							<h3 className="text-base sm:text-xl font-bold text-secondary-foreground">{item.title}</h3>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

export default ModalitySection;
