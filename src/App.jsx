import { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { Toaster } from '@/components/ui/toaster';
import { toast } from '@/components/ui/use-toast';

import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PracticesSection from '@/components/PracticesSection';
import AchievementsSection from '@/components/AchievementsSection';
import ToolsSection from '@/components/ToolsSection';
import FormSection from '@/components/FormSection';
import InstituteBioSection from '@/components/InstituteBioSection';
import UsSection from '@/components/UsSection';
import FloatingWhatsAppButton from '@/components/FloatingWhatsAppButton';
import Footer from '@/components/Footer';

const WHATSAPP_NUMBER = '5491151776826';

function SvgGradientDefinitions() {
	return (
		<svg width="0" height="0" style={{ position: 'absolute' }}>
			<defs>
				<linearGradient id="icon-gradient-fire" x1="0%" y1="0%" x2="100%" y2="0%">
					<stop offset="0%" stopColor="#5589AB" />
					<stop offset="100%" stopColor="#2A4F73" />
				</linearGradient>
			</defs>
		</svg>
	);
}

function App() {
	const [triggeredAnimations, setTriggeredAnimations] = useState({});
	const location = useLocation();
	const navigate = useNavigate();

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					setTriggeredAnimations((prev) => ({
						...prev,
						[entry.target.id]: entry.isIntersecting
					}));
				});
			},
			{ threshold: 0.1 }
		);
		const sections = document.querySelectorAll('section[id]');
		sections.forEach((section) => observer.observe(section));
		return () => {
			sections.forEach((section) => observer.unobserve(section));
		};
	}, [location.pathname]);

	useEffect(() => {
		window.scrollTo(0, 0);
	}, [location.pathname]);

	useEffect(() => {
		if (location.hash) {
			const sectionId = location.hash.replace('#', '');
			const element = document.getElementById(sectionId);
			if (element) {
				setTimeout(() => {
					element.scrollIntoView({ behavior: 'smooth' });
				}, 150);
			}
		}
	}, [location]);

	const handleWhatsAppRedirect = (
		messageText = 'Hola, quiero recibir más información sobre la *Terapia Transpersonal Individual Online* de la Escuela Aztlan'
	) => {
		const message = encodeURIComponent(messageText);
		window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
		toast({
			title: 'Redirigiendo a WhatsApp',
			description: 'Te conectamos con nuestro equipo de atención.'
		});
	};

	const scrollToSection = useCallback(
		(sectionId) => {
			const element = document.getElementById(sectionId);
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
				navigate(`#${sectionId}`, { replace: true });
			} else if (location.pathname !== '/') {
				navigate(`/#${sectionId}`);
			}
		},
		[navigate, location.pathname]
	);

	const commonProps = { scrollToSection };
	const isVisible = triggeredAnimations;

	return (
		<div className="min-h-screen bg-background font-main">
			<SvgGradientDefinitions />
			<Navbar scrollToSection={scrollToSection} />
			<HeroSection {...commonProps} isVisible={isVisible} />
			<PracticesSection {...commonProps} isVisible={isVisible} />
			<AchievementsSection {...commonProps} isVisible={isVisible} />
			<ToolsSection {...commonProps} isVisible={isVisible} />
			<FormSection {...commonProps} isVisible={isVisible} />
			<InstituteBioSection {...commonProps} isVisible={isVisible} />
			<UsSection {...commonProps} isVisible={isVisible} />
			<Footer handleWhatsAppRedirect={handleWhatsAppRedirect} />
			<FloatingWhatsAppButton handleWhatsAppRedirect={handleWhatsAppRedirect} isPromoVisible={false} bannerHeight={0} />
			<Toaster />
		</div>
	);
}

export default App;
