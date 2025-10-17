import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa";
import { FaClock, FaEnvelope } from "react-icons/fa6";
import contactImg from "../assets/contactimg.png";

const Contact = () => {
	const contactItems = [
		{
			icon: <FaMapMarkerAlt className='text-pink-600 text-xl' />,
			title: "Adres",
			content: (
				<p className='text-gray-600'>ul. Zaparkowa 58a, 42-400 Zawiercie</p>
			),
		},
		{
			icon: <FaPhoneAlt className='text-pink-600 text-xl' />,
			title: "Telefon",
			content: (
				<p className='text-gray-600'>
					<a href='#' className='hover:text-pink-600'>
						+48 533 846 775
					</a>
				</p>
			),
		},
		{
			icon: <FaEnvelope className='text-pink-600 text-xl' />,
			title: "Email",
			content: (
				<p className='text-gray-600'>
					<a href='#' className='hover:text-pink-600'>
						agnieszka@amkosmetologia.pl
					</a>
				</p>
			),
		},
		{
			icon: <FaClock className='text-pink-600 text-xl' />,
			title: "Godziny otwarcia",
			content: (
				<p className='text-gray-600'>
					PONIEDZIAłEK, CZWARTEK, PIĄTEK: 10:00 - 18:00 <br />
					WTOREK, ŚRODA: 12:00 - 20:00 <br />
					SOBOTA: 10:00 - 14:00 <br />
					NIEDZIELA: ZAMKNIĘTE
				</p>
			),
		},
	];

	const services = [
		{ value: "detox", label: "Oczyszczanie wodorowe" },
		{ value: "fillers", label: "Zabiegi  wypełniające" },
		{ value: "botox", label: "Wygładzanie zmarszczek" },
		{ value: "lips", label: "Kształtowanie ust" },
		{ value: "facetreat", label: "Mikrodermabrazja" },
		{ value: "other", label: "Other" },
	];

	const handleSubmit = async e => {
		e.preventDefault();
		const formData = new FormData(e.target);
		try {
			const response = await fetch("https://amkosmetologia.pl/mail.php", {
				method: "POST",
				body: formData,
			});
			const result = await response.text();
			if (result === "success") {
				alert("Wiadomość została wysłana!");
				e.target.reset();
			} else {
				alert("Wystąpił błąd przy wysyłaniu wiadomości.");
			}
		} catch (error) {
			alert(`Błąd sieci. Spróbuj ponownie później.', ${error.message}`);
		}
	};

	return (
		<article
			id='contact'
			className='py-20 overflow-hidden bg-gradient-to-r from-pink-100 to-purple-100'>
			<div className='container mx-auto px-4'>
				<header
					data-aos='fade-up'
					data-aos-delay='400'
					className='text-center mb-16 relative'>
					<div className='absolute -top-10 left-1/2 transform -translate-x-1/2 w-24 h-24 round-full bg-pink-100 opacity-30 z-0'></div>
					<h1 className='text-3xl md:text-4xl font-bold text-gray-800 mb-4 relative z-10'>
						Kontakt <span className='text-pink-600 '>Z Naszym Gabinetem</span>
					</h1>
					<p className='text-lg text-gray-600 max-w-2xl mx-auto relative z-10'>
						Twoje piękno, nasza pasja. Zadzwoń, napisz, odwiedź, zapytaj. Zadbaj
						o siebie z nami — czekamy na Ciebie każdego dnia!
					</p>
				</header>
				<main className='flex flex-col lg:flex-row gap-12'>
					<aside data-aos='fade-up' data-aos-delay='500' className='lg:w-2/5'>
						<section className='bg-white rounded-2xl shadow-xl p-8 h-full'>
							<h2 className='text-2xl font-bold text-gray-800 mb-6'>
								Skontaktuj się z Nami
							</h2>
							<address className='space-y-6'>
								{contactItems.map((item, index) => (
									<article key={index} className='flex items-start'>
										<figure className='bg-pink-100 p-3 rounded-full mr-4 flex-shrink-0'>
											{item.icon}
										</figure>
										<div>
											<h3 className='font-medium text-gray-800 mb-1'>
												{item.title}
											</h3>
											{item.content}
										</div>
									</article>
								))}
							</address>
							<figure className='mt-8 rounded-xl overflow-hidden shadow-md'>
								<img
									src={contactImg}
									className='w-full h-48 object-cover hover:scale-105 transition-transform duration-500'
									width='400'
									height='200'
									loading='lazy'
									alt='zabieg kosmetologiczny'
								/>
							</figure>
						</section>
					</aside>
					<section data-aos='fade-up' data-aos-delay='600' className='lg:w-3/5'>
						<div className='bg-white rounded-2xl shadow-xl p-8 h-full'>
							<h2 className='text-2xl font-bold text-gray-800 mb-6'>
								Umów się na wizytę
							</h2>
							<form onSubmit={handleSubmit} className='space-y-6'>
								<fieldset className='grid grid-cols-1 md:grid-cols-2 gap-6'>
									<div>
										<label className='block text-gray-700 font-medium mb-2'>
											Imię
										</label>
										<input
											type='text'
											id='name'
											name='name'
											className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500
                                         focus:border-transparent'
											placeholder='Twoje imię'
											required
										/>
									</div>
									<div>
										<label className='block text-gray-700 font-medium mb-2'>
											Numer Telefonu
										</label>
										<input
											type='text'
											id='phone'
											name='phone'
											className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500
                                         focus:border-transparent'
											placeholder='+48 XXX XXX XXX'
											required
										/>
									</div>
								</fieldset>
								<div>
									<label className='block text-gray-700 font-medium mb-2'>
										Twój Email
									</label>
									<input
										type='email'
										id='email'
										name='email'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500
                                         focus:border-transparent'
										placeholder='twoj@email.com'
										required
									/>
								</div>
								<div>
									<label className='block text-gray-700 font-medium mb-2'>
										Zainteresowanie zabiegami
									</label>
									<select
										id='service'
										name='service'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500
                                         focus:border-transparent'
										required>
										<option value=''>Wybierz zabieg</option>
										{services.map(service => (
											<option key={service.value} value={service.value}>
												{service.label}
											</option>
										))}
									</select>
								</div>
								<div>
									<label className='block text-gray-700 font-medium mb-2'>
										Twoja Wiadomość
									</label>
									<textarea
										id='message'
										name='message'
										rows='5'
										className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500
                                         focus:border-transparent'
										placeholder='Jesteśmy tu, aby pomóc Ci podjąć najlepszą decyzję dla Twojego komfortu i piękna'
										required
									/>
								</div>
								<div>
									<button
										type='submit'
										className='bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full transition shadow-lg w-full md:w-auto'
										aria-label='Potwierdź wiadomość'>
										Wyślij Wiadomość
									</button>
								</div>
							</form>
						</div>
					</section>
				</main>
				<figure
					data-aos='fade-up'
					data-aos-delay='600'
					className='mt-16 bg-white rounded-2xl shadow-xl overflow-hidden'>
					<iframe
						src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2538.1086929122425!2d19.434361976224622!3d50.494934784160215!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x471723bc78965d6f%3A0x1a0648c583dc93ed!2sZaparkowa%2058A%2C%2042-400%20Zawiercie!5e0!3m2!1spl!2spl!4v1754122661955!5m2!1spl!2spl'
						width='100%'
						height='450'
						style={{ border: 0 }}
						allowFullScreen=''
						loading='lazy'
						title='Mapa dojazdu do gabinetu kosmetologicznego'
						className='rounded-2xl'
						aria-label='Map showing beauty saloon location'></iframe>
				</figure>
			</div>
		</article>
	);
};

export default Contact;
