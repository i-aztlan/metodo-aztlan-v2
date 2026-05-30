import { motion } from 'framer-motion';
import { Award, Users, BookOpen, Youtube, Library } from 'lucide-react';
import { BASE_PATH } from '../constants';

const InstituteBioSection = ({ isVisible }) => {
	return (
		<section id="instituto" className="py-14 sm:py-16 bg-secondary font-main">
			<div className="container mx-auto px-4">
				<div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
					<motion.div
						initial={{ opacity: 0, x: -50 }}
						animate={isVisible && isVisible.instituto ? { opacity: 1, x: 0 } : {}}
						transition={{ duration: 0.8 }}
						className="space-y-6"
					>
						<div>
							<Library className="w-10 h-10 sm:w-12 sm:h-12 mb-3 text-secondary-foreground mx-auto lg:mx-0" />
							<h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-secondary-foreground mb-4 text-center lg:text-left">
								Quienes <span className="gradient-text-burgundy">Somos</span>
							</h2>
							<p className="text-sm sm:text-base text-secondary-foreground/80 leading-relaxed">
								La Escuela Aztlan de Psicología, Filosofía y Humanidades Aztlan es una Asociación Civil inscripta en la I.G.J., bajo el Nº 748. Fundada por el Prof. León Azulay, filósofo dedicado a la enseñanza y formación dentro de la Psicología Transpersonal y la Filosofía desde hace más de 60 años. Ha desarrollado el novedoso Método Aztlan®, que responde a un nuevo paradigma educativo y cultural.
							</p>
						</div>

						<div className="grid grid-cols-4 gap-3 sm:gap-4">
							{[
								{ icon: Award, number: '+60', label: 'Años' },
								{ icon: Users, number: '+20K', label: 'Alumnos' },
								{ icon: BookOpen, number: '+50', label: 'Cursos' },
								{ icon: Youtube, number: '+300K', label: 'YouTube', href: 'https://www.youtube.com/@Elescarabajodeoroaztlan' }
							].map((stat, index) => {
								const cardContent = (
									<>
										<stat.icon className="w-6 h-6 sm:w-7 sm:h-7 icon-gradient-burgundy mx-auto mb-1.5" />
										<div className="text-lg sm:text-xl font-bold text-secondary-foreground">{stat.number}</div>
										<div className="text-[11px] sm:text-xs text-secondary-foreground/70 font-medium">{stat.label}</div>
									</>
								);
								const className = 'text-center bg-background/5 p-3 rounded-lg border border-secondary-foreground/10 block hover:border-secondary-foreground/30 transition-colors';
								const motionProps = {
									initial: { opacity: 0, y: 20 },
									animate: isVisible && isVisible.instituto ? { opacity: 1, y: 0 } : {},
									transition: { delay: 0.2 + index * 0.1 }
								};
								return stat.href ? (
									<motion.a key={index} href={stat.href} target="_blank" rel="noopener noreferrer" className={className} {...motionProps}>
										{cardContent}
									</motion.a>
								) : (
									<motion.div key={index} className={className} {...motionProps}>
										{cardContent}
									</motion.div>
								);
							})}
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, x: 50 }}
						animate={isVisible && isVisible.instituto ? { opacity: 1, x: 0 } : {}}
						transition={{ duration: 0.8, delay: 0.3 }}
						className="relative order-first lg:order-last"
					>
						<img
							draggable={false}
							className="w-full h-[220px] sm:h-[320px] lg:h-[400px] object-contain rounded-2xl"
							src={`${BASE_PATH}/logo.png`}
							alt="Logo del Instituto Aztlan"
						/>
					</motion.div>
				</div>
			</div>
		</section>
	);
};

export default InstituteBioSection;
