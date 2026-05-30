import { motion } from 'framer-motion';

// --- CONFIGURACIÓN DEL EQUIPO ---

const teamMembers = [
	{
		name: 'Dir. León Azulay',
		imageUrl: 'https://aztlan.org.ar/curso/wp-content/uploads/2025/04/Leon.png'
	},
	{
		name: 'Florencia Santoni',
		imageUrl: 'https://aztlan.org.ar/curso/wp-content/uploads/2025/04/Florencia.png'
	},
	{
		name: 'Nicolás\nNardi',
		imageUrl: 'https://aztlan.org.ar/curso/wp-content/uploads/2025/04/Nicolas-1.png'
	},
	{
		name: 'Lucía Nardi',
		imageUrl: 'https://aztlan.org.ar/curso/wp-content/uploads/2025/04/Lucia.png'
	},
	{
		name: 'Germán Rosboch',
		imageUrl: 'https://aztlan.org.ar/curso/wp-content/uploads/2025/04/German.png'
	},
	{
		name: 'Máximo Devoto',
		imageUrl: 'https://aztlan.org.ar/curso/wp-content/uploads/2025/04/Maximo.png'
	},
	{
		name: 'Iara\nNardi',
		imageUrl: 'https://aztlan.org.ar/curso/wp-content/uploads/2025/04/iara.png'
	},
	{
		name: 'Ayrton\nReal',
		imageUrl: 'https://aztlan.org.ar/curso/wp-content/uploads/2025/04/Ayrton.png'
	}
];

const UsSection = ({ isVisible }) => {
	return (
		<section id="us" className="pt-2 pb-14 sm:pt-4 sm:pb-16 font-main bg-secondary">
			<div className="container mx-auto px-4">
				<div className="grid grid-cols-4 sm:grid-cols-4 lg:grid-cols-8 gap-x-3 gap-y-6 justify-items-center max-w-6xl mx-auto">
					{teamMembers.map((member, index) => (
						<motion.div
							key={index}
							initial={{ opacity: 0, y: 30 }}
							animate={isVisible && isVisible.us ? { opacity: 1, y: 0 } : {}}
							transition={{ delay: index * 0.05 }}
							whileHover={{ scale: 1.08, y: -4 }}
							className="flex flex-col items-center text-center space-y-2 group"
						>
							<div className="relative p-1 transition-colors duration-300">
								<img
									src={member.imageUrl}
									alt={`Foto de ${member.name.replace('\n', ' ')}`}
									draggable="false"
									className="w-16 h-16 sm:w-20 sm:h-20 object-cover select-none"
								/>
							</div>

							<p className="text-xs sm:text-sm font-semibold text-secondary-foreground leading-tight whitespace-pre-line">{member.name}</p>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

export default UsSection;
