import { motion } from 'framer-motion';
import { Target, Zap, Compass, Star, Lightbulb, CheckCircle } from 'lucide-react';

const Highlight = ({ children }) => <span className="font-bold gradient-text-burgundy">{children}</span>;

const achievements = [
	{
		icon: Target,
		content: (
			<>
				Superar nuestros <Highlight>complejos psicológicos</Highlight>.
			</>
		)
	},
	{
		icon: Zap,
		content: (
			<>
				Dirigir y canalizar nuestra <Highlight>energía mental</Highlight>.
			</>
		)
	},
	{
		icon: Star,
		content: (
			<>
				Conectarnos con nuestra <Highlight>función creativa y trascendente</Highlight>.
			</>
		)
	},
	{
		icon: Compass,
		content: (
			<>
				Guiarnos por los <Highlight>sincronismos</Highlight> y ayudas.
			</>
		)
	},
	{
		icon: Lightbulb,
		content: (
			<>
				Diferenciar la <Highlight>intuición</Highlight> de las fantasías destructivas.
			</>
		)
	}
];

const AchievementsSection = ({ isVisible }) => {
	return (
		<section id="logros" className="py-20 sm:py-24 font-main bg-background">
			<div className="container mx-auto px-4">
				<motion.div
					initial={{ opacity: 0, y: 50 }}
					animate={isVisible && isVisible.logros ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.8 }}
					className="text-center mb-14 sm:mb-16 max-w-4xl mx-auto"
				>
					<CheckCircle className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 sm:mb-6 text-foreground" />
					<h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground">
						Con estas prácticas <span className="gradient-text-burgundy">lograremos</span>
					</h2>
				</motion.div>

				<div className="grid md:grid-cols-6 gap-x-8 sm:gap-x-12 gap-y-10 sm:gap-y-12 max-w-5xl mx-auto">
					{achievements.map((achievement, index) => {
						const pyramidPositions = [
							'md:col-span-2 md:col-start-1',
							'md:col-span-2 md:col-start-3',
							'md:col-span-2 md:col-start-5',
							'md:col-span-2 md:col-start-2',
							'md:col-span-2 md:col-start-4'
						];
						return (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 30 }}
								animate={isVisible && isVisible.logros ? { opacity: 1, y: 0 } : {}}
								transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
								className={`flex flex-col items-center text-center ${pyramidPositions[index]}`}
							>
								<achievement.icon className="w-10 h-10 sm:w-12 sm:h-12 icon-gradient-burgundy mb-4 sm:mb-5" />
								<p className="text-foreground/85 leading-relaxed text-base sm:text-[1.05rem]">{achievement.content}</p>
							</motion.div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default AchievementsSection;
