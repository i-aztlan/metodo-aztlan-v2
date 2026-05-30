import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BASE_PATH } from '../constants';

const MENU_ITEMS = [
	{ id: 'inicio', label: 'Inicio' },
	{ id: 'practicas', label: 'Prácticas' },
	{ id: 'logros', label: 'Logros' },
	{ id: 'herramientas', label: 'Herramientas' },
	{ id: 'formulario', label: 'Contacto' },
	{ id: 'instituto', label: 'Nosotros' }
];

const Navbar = ({ scrollToSection }) => {
	const [isOpen, setIsOpen] = useState(false);

	const handleLinkClick = (sectionId) => {
		scrollToSection(sectionId);
		setIsOpen(false);
	};

	const menuVariants = {
		hidden: { opacity: 0, y: -20 },
		visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1 } }
	};
	const itemVariants = {
		hidden: { opacity: 0, y: -10 },
		visible: { opacity: 1, y: 0 }
	};

	return (
		<nav className="fixed top-0 w-full bg-[hsl(var(--navbar-background))]/80 backdrop-blur-md z-50 border-b border-foreground/10 font-main">
			<div className="container mx-auto px-4 py-3">
				<div className="flex justify-between items-center">
					<motion.div
						initial={{ opacity: 0, x: -20 }}
						animate={{ opacity: 1, x: 0 }}
						className="flex items-center cursor-pointer"
						onClick={() => handleLinkClick('inicio')}
					>
						<img draggable={false} alt="Logo Centro Aztlan" className="w-9 h-9 sm:w-10 sm:h-10 mr-2 sm:mr-3 flex-shrink-0" src={`${BASE_PATH}/logo.png`} />
						<span className="font-display text-sm sm:text-lg md:text-xl lg:text-2xl font-bold text-foreground leading-tight">
							Escuela Aztlan de Psicología y Filosofía
						</span>
					</motion.div>

					<div className="hidden lg:flex space-x-2">
						{MENU_ITEMS.map((item) => (
							<button
								key={item.id}
								onClick={() => scrollToSection(item.id)}
								className="text-foreground/90 hover:text-foreground hover:bg-foreground/10 transition-all rounded-md px-3 py-2 font-medium"
							>
								{item.label}
							</button>
						))}
					</div>

					<div className="lg:hidden">
						<button onClick={() => setIsOpen(!isOpen)} className="text-foreground/80 hover:text-foreground">
							{isOpen ? <X size={28} /> : <Menu size={28} />}
						</button>
					</div>
				</div>
			</div>

			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial="hidden"
						animate="visible"
						exit="hidden"
						variants={menuVariants}
						className="absolute top-full left-0 w-full bg-background/95 backdrop-blur-lg lg:hidden border-b border-foreground/10"
					>
						<div className="flex flex-col items-center space-y-4 py-6">
							{MENU_ITEMS.map((item) => (
								<motion.button
									key={item.id}
									variants={itemVariants}
									onClick={() => handleLinkClick(item.id)}
									className="text-xl text-foreground/80 hover:text-foreground transition-colors font-medium"
								>
									{item.label}
								</motion.button>
							))}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</nav>
	);
};

export default Navbar;
