import { motion } from 'framer-motion';
import { Moon, BookOpen, Layers } from 'lucide-react';

const tools = [
	{ icon: Moon, name: 'Astrología' },
	{ icon: BookOpen, name: 'I Ching' },
	{ icon: Layers, name: 'Tarot' }
];

const ToolsSection = ({ isVisible }) => {
	return (
		<section id="herramientas" className="py-14 sm:py-16 font-main bg-secondary">
			<div className="container mx-auto px-4 max-w-4xl">
				<motion.p
					initial={{ opacity: 0, y: 20 }}
					animate={isVisible && isVisible.herramientas ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.6 }}
					className="text-xs sm:text-sm text-secondary-foreground/60 text-center mb-6 sm:mb-8 uppercase tracking-[0.2em] font-medium"
				>
					Herramientas de psicodiagnóstico
				</motion.p>
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={isVisible && isVisible.herramientas ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.6, delay: 0.2 }}
					className="flex flex-wrap justify-center items-center gap-x-10 sm:gap-x-16 gap-y-6"
				>
					{tools.map((tool, index) => (
						<div key={index} className="flex items-center gap-3">
							<tool.icon className="w-7 h-7 sm:w-8 sm:h-8 icon-gradient-burgundy" />
							<h3 className="text-lg sm:text-xl font-bold text-secondary-foreground">{tool.name}</h3>
						</div>
					))}
				</motion.div>
			</div>
		</section>
	);
};

export default ToolsSection;
