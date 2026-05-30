import { Button } from '@/components/ui/button';
import { Phone, Mail, MapPin, MessageCircle, ShieldCheck, BookOpen } from 'lucide-react';
import { BASE_PATH } from '../constants';

const Footer = ({ handleWhatsAppRedirect }) => {
	const handleTrackedWhatsAppClick = () => {
		handleWhatsAppRedirect();
	};

	return (
		<footer className="bg-secondary text-secondary-foreground/80 py-16 font-main border-t border-secondary-foreground/15">
			<div className="container mx-auto px-4">
				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
					<div className="space-y-4">
						<div className="font-display text-2xl font-bold text-secondary-foreground flex items-center">
							<img draggable={false} alt="Logo Escuela Aztlan - Piedra Solar Azteca" className="w-10 h-10 mr-3" src={`${BASE_PATH}/logo.png`} />
							Escuela Aztlan de Psicología y Filosofía
						</div>
						<p className="text-secondary-foreground/70 leading-relaxed">
							Difundiendo la Psicología Profunda de Carl Jung, el Cuarto Camino de Gurdjieff, el Budismo y el Mindfulness para el autoconocimiento y desarrollo personal.
						</p>
						<div className="text-sm text-secondary-foreground/70 space-y-1">
							<p className="flex items-center">
								<BookOpen className="w-4 h-4 mr-2 icon-gradient-burgundy" />
								Psicología, Filosofía y Humanidades.
							</p>
							<p>Dir. León Azulay</p>
							<p className="flex items-center">
								<ShieldCheck className="w-4 h-4 mr-2 icon-gradient-burgundy" />
								Asociación Civil Inscripta en la I.G.J. Nº748
							</p>
							<p>Centro Nacional de Organizaciones de la Comunidad Nº16528</p>
						</div>
					</div>

					<div className="space-y-4">
						<span className="text-lg font-semibold text-secondary-foreground">Contacto Directo</span>
						<div className="space-y-3">
							<div className="flex items-center space-x-3">
								<Phone className="w-5 h-5 icon-gradient-burgundy flex-shrink-0" />
								<a href="tel:+5491151776826" className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors">
									+54 9 11 5177-6826
								</a>
							</div>
							<div className="flex items-center space-x-3">
								<Mail className="w-5 h-5 icon-gradient-burgundy flex-shrink-0" />
								<a href="mailto:secretaria@aztlan.org.ar" className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors">
									secretaria@aztlan.org.ar
								</a>
							</div>
							<div className="flex items-start space-x-3">
								<MapPin className="w-5 h-5 icon-gradient-burgundy flex-shrink-0 mt-1" />
								<span className="text-secondary-foreground/70">Modalidad Online</span>
							</div>
						</div>
					</div>

					<div className="space-y-4">
						<span className="text-lg font-semibold text-secondary-foreground">Más Información</span>
						<div className="space-y-2">
							{[
								{
									label: 'Prácticas',
									action: () => document.getElementById('practicas')?.scrollIntoView({ behavior: 'smooth' })
								},
								{
									label: 'Quienes Somos',
									action: () => document.getElementById('instituto')?.scrollIntoView({ behavior: 'smooth' })
								},
								{
									label: 'Solicitar información',
									action: () => document.getElementById('formulario')?.scrollIntoView({ behavior: 'smooth' })
								}
							].map((link) => (
								<div key={link.label}>
									<button onClick={link.action} className="text-secondary-foreground/70 hover:text-secondary-foreground transition-colors">
										{link.label}
									</button>
								</div>
							))}
						</div>
					</div>

					<div className="space-y-4">
						<span className="text-lg font-semibold text-secondary-foreground">Contáctate</span>
						<p className="text-secondary-foreground/70">Estamos aquí para ayudarte.</p>
						<Button onClick={() => handleTrackedWhatsAppClick()} className="bg-green-600 hover:bg-green-700 text-white w-full py-3 text-lg rounded-full">
							<MessageCircle className="w-5 h-5 mr-2" />
							Contactar por WhatsApp
						</Button>
					</div>
				</div>

				<div className="border-t border-secondary-foreground/10 mt-12 pt-8 text-center">
					<p className="text-secondary-foreground/60">© {new Date().getFullYear()} Centro Cultural Aztlan | Todos los derechos reservados.</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
