import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Award, Users, ArrowRight, PlayCircle, YoutubeIcon, Video, CalendarDays, Clock } from 'lucide-react';
import { BASE_PATH } from '../constants';

const YOUTUBE_VIDEO_ID = 'ZrGGSJY2iY0';
const videoThumbnailUrl = `${BASE_PATH}/portada.jpg`;

const HeroSection = ({ isVisible, scrollToSection }) => {
	const [playVideo, setPlayVideo] = useState(false);

	return (
		<section id="inicio" className="relative pt-28 pb-16 sm:pb-24 bg-secondary overflow-hidden font-main">
			<div
				aria-hidden="true"
				className="absolute -top-20 -right-32 w-[28rem] h-[28rem] rounded-[55%_45%_60%_40%/50%_60%_40%_50%] bg-background/40 blur-2xl pointer-events-none"
			/>
			<div
				aria-hidden="true"
				className="absolute -bottom-32 -left-24 w-[22rem] h-[22rem] rounded-[40%_60%_50%_55%/55%_45%_60%_50%] bg-primary/20 blur-3xl pointer-events-none"
			/>

			<div className="relative container mx-auto px-4 sm:px-8">
				<motion.div
					initial={{ opacity: 0, y: 50 }}
					animate={isVisible && isVisible.inicio ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.8 }}
					className="max-w-6xl mx-auto text-center space-y-8 sm:space-y-12"
				>
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={isVisible && isVisible.inicio ? { opacity: 1, y: 0 } : {}}
						transition={{ delay: 0.2 }}
						className="space-y-5 sm:space-y-6"
					>
						<span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-background/15 border border-secondary-foreground/15 text-[11px] sm:text-base font-medium text-secondary-foreground/80">
							<Video className="w-3 h-3 sm:w-5 sm:h-5" />
							Sesiones online por videoconferencia
						</span>

						<h1 className="font-display font-bold text-secondary-foreground leading-tight">
							<span className="block text-[2.25rem] leading-[1.1] sm:text-5xl md:text-7xl 2xl:text-8xl">Terapia Transpersonal</span>
							<span className="block text-xl sm:text-3xl md:text-5xl 2xl:text-6xl mt-2 sm:mt-3 font-medium">de C. G. Jung y Cuarto Camino</span>
						</h1>

						<p className="text-lg sm:text-2xl md:text-3xl text-secondary-foreground/75 leading-relaxed italic max-w-3xl mx-auto font-light">
							Te invitamos a iniciar un <span className="font-semibold not-italic gradient-text-burgundy">camino de Transformación Interior</span>.
						</p>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, scale: 0.95 }}
						animate={isVisible && isVisible.inicio ? { opacity: 1, scale: 1 } : {}}
						transition={{ duration: 0.8, delay: 0.4 }}
						className="w-full max-w-5xl mx-auto"
					>
						<div className="relative aspect-video w-full rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden bg-secondary-foreground/10 p-1 sm:p-1.5">
							{playVideo ? (
								<iframe
									className="absolute top-0 left-0 w-full h-full rounded-[1.75rem] sm:rounded-[2.25rem]"
									src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
									title="Video de presentación de la Terapia Individual"
									allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
									allowFullScreen
								></iframe>
							) : (
								<div className="relative w-full h-full cursor-pointer" onClick={() => setPlayVideo(true)}>
									<img
										draggable={false}
										className="w-full h-full object-contain sm:object-cover rounded-[1.75rem] sm:rounded-[2.25rem] bg-secondary-foreground/10"
										src={videoThumbnailUrl}
										alt="Video de presentación de la Terapia Individual"
									/>
									<div className="absolute inset-0 flex items-center justify-center bg-secondary-foreground/10 rounded-[1.75rem] sm:rounded-[2.25rem]">
										<PlayCircle className="w-20 h-20 sm:w-24 sm:h-24 text-secondary/80 hover:text-secondary transition-all duration-300" />
									</div>
								</div>
							)}
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={isVisible && isVisible.inicio ? { opacity: 1, y: 0 } : {}}
						transition={{ delay: 0.6 }}
						className="flex flex-col items-center gap-4 sm:gap-5"
					>
						<Button
							size="lg"
							onClick={() => scrollToSection('formulario')}
							className="bg-primary text-primary-foreground hover:bg-primary/90 px-10 sm:px-12 py-6 sm:py-7 text-base sm:text-lg shadow-xl rounded-full"
						>
							Solicitar más información
							<ArrowRight className="w-5 h-5 ml-2" />
						</Button>

						<div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm sm:text-base text-secondary-foreground/70">
							<span className="flex items-center gap-1.5">
								<CalendarDays className="w-4 h-4" />
								4 encuentros al mes
							</span>
							<span className="text-secondary-foreground/30">·</span>
							<span className="flex items-center gap-1.5">
								<Clock className="w-4 h-4" />
								50 minutos por sesión
							</span>
						</div>
					</motion.div>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={isVisible && isVisible.inicio ? { opacity: 1, y: 0 } : {}}
						transition={{ delay: 0.8 }}
						className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:gap-x-10 pt-4 border-t border-secondary-foreground/10 mt-2"
					>
						<div className="flex items-center space-x-2">
							<Award className="w-5 h-5 text-secondary-foreground/70" />
							<span className="text-sm text-secondary-foreground/70 font-medium">+60 Años de Trayectoria</span>
						</div>

						<div className="flex items-center space-x-2">
							<Users className="w-5 h-5 text-secondary-foreground/70" />
							<span className="text-sm text-secondary-foreground/70 font-medium">+20,000 Alumnos</span>
						</div>

						<a
							href="https://www.youtube.com/@Elescarabajodeoroaztlan"
							target="_blank"
							rel="noopener noreferrer"
							className="flex items-center space-x-2 hover:text-secondary-foreground transition-colors"
						>
							<YoutubeIcon className="w-5 h-5 text-secondary-foreground/70" />
							<span className="text-sm text-secondary-foreground/70 font-medium">+300K</span>
						</a>
					</motion.div>
				</motion.div>
			</div>
		</section>
	);
};

export default HeroSection;
