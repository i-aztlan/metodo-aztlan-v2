import { motion } from 'framer-motion';
import { Flame, Sun, Unlink, Eye, Users, Sprout, Sparkles } from 'lucide-react';

const Highlight = ({ children }) => <span className="font-bold gradient-text-burgundy">{children}</span>;

const practices = [
	{
		icon: Flame,
		content: (
			<>
				<Highlight>Transformar las emociones negativas</Highlight>, no reprimirlas.
			</>
		)
	},
	{
		icon: Sun,
		content: (
			<>
				Darle el poder a nuestros <Highlight>lados luminosos</Highlight>, no a los yoes destructivos.
			</>
		)
	},
	{
		icon: Unlink,
		content: (
			<>
				Liberarnos de los apegos psicológicos y físicos. La <Highlight>No Identificación</Highlight>.
			</>
		)
	},
	{
		icon: Eye,
		content: (
			<>
				Aprender a <Highlight>observarnos imparcialmente</Highlight> para así cultivar un pensamiento claro, y sentimientos y emociones positivas. No somatizar los estados negativos de la mente.
			</>
		)
	},
	{
		icon: Users,
		content: (
			<>
				Moverme con mayor consciencia en mis vínculos y relaciones con un conocimiento más profundo de los otros y de mí. <Highlight>Consideración Externa</Highlight>.
			</>
		)
	},
	{
		icon: Sprout,
		content: (
			<>
				Desenterrar nuestra <Highlight>Esencia</Highlight> oprimida y reprimida por la personalidad impuesta por la sociedad.
			</>
		)
	}
];

const PracticesSection = ({ isVisible }) => {
	return (
		<section id="practicas" className="py-20 sm:py-24 font-main bg-background">
			<div className="container mx-auto px-4">
				<motion.div
					initial={{ opacity: 0, y: 50 }}
					animate={isVisible && isVisible.practicas ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.8 }}
					className="text-center mb-14 sm:mb-16 max-w-4xl mx-auto"
				>
					<Sparkles className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 sm:mb-6 text-foreground" />
					<h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground">
						Prácticas que <span className="gradient-text-burgundy">trabajaremos</span> en la Terapia
					</h2>
				</motion.div>

				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 sm:gap-x-12 gap-y-10 sm:gap-y-12 max-w-5xl mx-auto">
					{practices.map((practice, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 30 }}
							animate={isVisible && isVisible.practicas ? { opacity: 1, y: 0 } : {}}
							transition={{ duration: 0.6, delay: 0.1 + index * 0.08 }}
							className="flex flex-col items-center text-center"
						>
							<practice.icon className="w-10 h-10 icon-gradient-burgundy mb-4 flex-shrink-0" />
							<p className="text-foreground/85 leading-relaxed text-base sm:text-[1.05rem]">{practice.content}</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

export default PracticesSection;
