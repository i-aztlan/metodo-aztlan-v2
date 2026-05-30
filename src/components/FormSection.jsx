import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, User, Phone, Globe, MessageSquare, Send, PenSquare, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

// Objeto para almacenar los datos del formulario de manera limpia
const initialFormData = {
	'Potential Name': '',
	'Contacts.Last Name': '',
	'Contacts.Email': '',
	POTENTIALCF3: '', // Teléfono
	POTENTIALCF5: '', // País
	POTENTIALCF1: '', // Red Social
	POTENTIALCF6: '' // Comentarios
};

const FormSection = ({ isVisible }) => {
	const { toast } = useToast();
	const [formData, setFormData] = useState(initialFormData);
	const [errors, setErrors] = useState({});
	const [isSubmitting, setIsSubmitting] = useState(false);

	// Función para manejar los cambios en todos los inputs
	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prevData) => ({
			...prevData,
			[name]: value
		}));
		// Limpiar el error cuando el usuario empieza a escribir
		if (errors[name]) {
			setErrors((prevErrors) => ({
				...prevErrors,
				[name]: null
			}));
		}
	};

	// Función de validación interna, mucho más limpia
	const validateForm = () => {
		const newErrors = {};
		const emailRegex = /^([A-Za-z0-9-._%'+/]+@[A-Za-z0-9.-]+\.[a-zA-Z]{2,22})$/;

		if (!formData['Potential Name']?.trim()) newErrors['Potential Name'] = 'El nombre no puede estar vacío';
		if (!formData['Contacts.Last Name']?.trim()) newErrors['Contacts.Last Name'] = 'El apellido no puede estar vacío';
		if (!formData['Contacts.Email']?.trim()) {
			newErrors['Contacts.Email'] = 'El correo electrónico no puede estar vacío';
		} else if (!emailRegex.test(formData['Contacts.Email'])) {
			newErrors['Contacts.Email'] = 'Ingrese un correo válido';
		}
		if (!formData.POTENTIALCF3?.trim()) newErrors.POTENTIALCF3 = 'El teléfono no puede estar vacío';
		if (!formData.POTENTIALCF5?.trim()) newErrors.POTENTIALCF5 = 'El país no puede estar vacío';
		// 👉 NUEVO: Red social es ahora obligatoria
		if (!formData.POTENTIALCF1?.trim()) newErrors.POTENTIALCF1 = 'La red social no puede estar vacía';

		setErrors(newErrors);
		// El formulario es válido si el objeto de errores está vacío
		return Object.keys(newErrors).length === 0;
	};

	// Función para manejar el envío del formulario
	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!validateForm()) {
			toast({
				variant: 'destructive',
				title: 'Error de validación',
				description: 'Por favor, completa todos los campos obligatorios.'
			});
			return;
		}

		setIsSubmitting(true);

		// Usamos URLSearchParams para codificar los datos como lo haría un form HTML
		const body = new URLSearchParams();

		// 1. Campos del formulario (desde el estado de React)
		Object.entries(formData).forEach(([key, value]) => {
			body.append(key, value);
		});

		// 2. Campos ocultos y fijos (obtenidos de tu análisis de red)
		body.append('xnQsjsdp', 'df20d9cf7b338fd10d109a365786583e93af864a99a0b392921f1c4a67e35f18');
		body.append('zc_gad', '');
		body.append('xmIwtLD', 'dc19e682d5654a2692de7feda91368488f2c279b00e1a79f3ce0d28c235b32b6dae5f7ddac9614c070075d85e1f327e4');
		body.append('actionType', 'UG90ZW50aWFscw==');
		body.append('returnURL', 'null'); // Puedes cambiar esto a una página de "gracias" si quieres
		body.append('Pipeline', 'Terapia Individual');
		body.append('Stage', 'Nueva consulta');
		body.append('Amount', '0');

		try {
			const response = await fetch('https://bigin.zoho.com/crm/WebForm', {
				method: 'POST',
				body: body
				// No es necesario 'Content-Type', el navegador lo establece automáticamente con URLSearchParams
			});

			// Aunque la respuesta de Zoho suele ser un 200 con una página de éxito,
			// no necesitamos leerla. Si la petición no lanza un error, asumimos que fue bien.
			if (response.ok) {
				toast({
					title: '¡Consulta enviada!',
					description: 'Gracias por contactarnos. Te responderemos pronto.'
				});
				setFormData(initialFormData); // Resetea el formulario

				window.dataLayer = window.dataLayer || [];
				window.dataLayer.push({
					event: 'lead_form_submitted',
					form_id: 'formsubmit'
				});
			} else {
				throw new Error('La respuesta del servidor no fue exitosa.');
			}
		} catch (error) {
			console.error('Error al enviar el formulario:', error);
			toast({
				variant: 'destructive',
				title: 'Hubo un problema',
				description: 'No se pudo enviar tu consulta. Por favor, inténtalo de nuevo más tarde.'
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<section id="formulario" className="relative py-20 sm:py-24 bg-background font-main overflow-hidden">
			<div
				aria-hidden="true"
				className="absolute -top-20 -left-32 w-[26rem] h-[26rem] rounded-[55%_45%_60%_40%/50%_60%_40%_50%] bg-secondary/15 blur-3xl pointer-events-none"
			/>
			<div className="relative container mx-auto px-4">
				<motion.div
					initial={{ opacity: 0, y: 50 }}
					animate={isVisible?.formulario ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.8 }}
					className="text-center mb-10 sm:mb-12"
				>
					<PenSquare className="w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-4 text-foreground" />
					<h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-foreground mb-4 sm:mb-6 leading-tight">
						¿Te gustaría solicitar más información
						<br className="hidden sm:block" /> sobre la <span className="gradient-text-burgundy">Terapia Individual</span>?
					</h2>
					<p className="text-base sm:text-lg text-foreground/80 max-w-2xl mx-auto">
						Dejanos tus datos y te contactaremos a la brevedad.
					</p>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 50 }}
					animate={isVisible?.formulario ? { opacity: 1, y: 0 } : {}}
					transition={{ duration: 0.8, delay: 0.2 }}
					className="w-full max-w-3xl mx-auto bg-secondary/95 backdrop-blur-lg border border-secondary-foreground/15 rounded-3xl shadow-xl p-8 md:p-12"
				>
					{/* El formulario ahora se maneja con el estado de React */}
					<form onSubmit={handleSubmit} noValidate>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
							{/* Nombre */}
							<div>
								<label className="flex items-center text-secondary-foreground/80 mb-2">
									<User className="w-4 h-4 mr-2" /> Nombre
								</label>
								<input
									name="Potential Name"
									type="text"
									maxLength="120"
									value={formData['Potential Name']}
									onChange={handleChange}
									className="bg-background border border-border text-foreground placeholder:text-foreground/50 rounded-lg p-3 w-full focus:ring-2 focus:ring-primary focus:border-transparent"
									placeholder="Tu nombre"
								/>
								{errors['Potential Name'] && <p className="text-red-500 text-sm mt-1">{errors['Potential Name']}</p>}
							</div>

							{/* Apellido */}
							<div>
								<label className="flex items-center text-secondary-foreground/80 mb-2">
									<User className="w-4 h-4 mr-2" /> Apellido
								</label>
								<input
									name="Contacts.Last Name"
									type="text"
									maxLength="80"
									value={formData['Contacts.Last Name']}
									onChange={handleChange}
									className="bg-background border border-border text-foreground placeholder:text-foreground/50 rounded-lg p-3 w-full focus:ring-2 focus:ring-primary focus:border-transparent"
									placeholder="Tu apellido"
								/>
								{errors['Contacts.Last Name'] && <p className="text-red-500 text-sm mt-1">{errors['Contacts.Last Name']}</p>}
							</div>

							{/* Email */}
							<div className="md:col-span-2">
								<label className="flex items-center text-secondary-foreground/80 mb-2">
									<Mail className="w-4 h-4 mr-2" /> Correo electrónico
								</label>
								<input
									name="Contacts.Email"
									type="email"
									maxLength="100"
									value={formData['Contacts.Email']}
									onChange={handleChange}
									className="bg-background border border-border text-foreground placeholder:text-foreground/50 rounded-lg p-3 w-full focus:ring-2 focus:ring-primary focus:border-transparent"
									placeholder="tuemail@ejemplo.com"
								/>
								{errors['Contacts.Email'] && <p className="text-red-500 text-sm mt-1">{errors['Contacts.Email']}</p>}
							</div>

							{/* Teléfono */}
							<div>
								<label className="flex items-center text-secondary-foreground/80 mb-2">
									<Phone className="w-4 h-4 mr-2" /> Teléfono
								</label>
								<input
									name="POTENTIALCF3"
									type="text"
									maxLength="20"
									value={formData.POTENTIALCF3}
									onChange={handleChange}
									className="bg-background border border-border text-foreground placeholder:text-foreground/50 rounded-lg p-3 w-full focus:ring-2 focus:ring-primary focus:border-transparent"
									placeholder="+54 9 11..."
								/>
								{errors.POTENTIALCF3 && <p className="text-red-500 text-sm mt-1">{errors.POTENTIALCF3}</p>}
							</div>

							{/* País */}
							<div>
								<label className="flex items-center text-secondary-foreground/80 mb-2">
									<Globe className="w-4 h-4 mr-2" /> País
								</label>
								<input
									name="POTENTIALCF5"
									type="text"
									maxLength="255"
									value={formData.POTENTIALCF5}
									onChange={handleChange}
									className="bg-background border border-border text-foreground placeholder:text-foreground/50 rounded-lg p-3 w-full focus:ring-2 focus:ring-primary focus:border-transparent"
									placeholder="Tu país de residencia"
								/>
								{errors.POTENTIALCF5 && <p className="text-red-500 text-sm mt-1">{errors.POTENTIALCF5}</p>}
							</div>

							{/* Red social (Ahora Obligatoria) */}
							<div className="md:col-span-2">
								<label className="flex items-center text-secondary-foreground/80 mb-2">
									<MessageSquare className="w-4 h-4 mr-2" /> Red Social
								</label>
								<input
									name="POTENTIALCF1"
									type="text"
									maxLength="255"
									value={formData.POTENTIALCF1}
									onChange={handleChange}
									className="bg-background border border-border text-foreground placeholder:text-foreground/50 rounded-lg p-3 w-full focus:ring-2 focus:ring-primary focus:border-transparent"
									placeholder="Tu perfil de Instagram, Facebook, etc."
								/>
								{errors.POTENTIALCF1 && <p className="text-red-500 text-sm mt-1">{errors.POTENTIALCF1}</p>}
							</div>

							{/* Comentarios */}
							<div className="md:col-span-2">
								<label className="flex items-center text-secondary-foreground/80 mb-2">
									<MessageSquare className="w-4 h-4 mr-2" /> Comentarios (opcional)
								</label>
								<textarea
									name="POTENTIALCF6"
									maxLength="2000"
									value={formData.POTENTIALCF6}
									onChange={handleChange}
									className="bg-background border border-border text-foreground placeholder:text-foreground/50 rounded-lg p-3 w-full h-28 resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
									placeholder="Escribe tu consulta aquí..."
								/>
							</div>

							{/* Botón de envío */}
							<div className="md:col-span-2 pt-4">
								<button
									type="submit"
									disabled={isSubmitting}
									className="w-full flex items-center justify-center bg-primary text-primary-foreground font-bold py-4 px-6 rounded-full text-lg hover:bg-primary/90 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
								>
									{isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : 'Enviar Consulta'}
									{!isSubmitting && <Send className="w-5 h-5 ml-2" />}
								</button>
							</div>
						</div>
					</form>
				</motion.div>
			</div>
		</section>
	);
};

export default FormSection;
