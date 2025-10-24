import { useState } from "react";

import { FaClinicMedical, FaFacebookF, FaInstagram } from "react-icons/fa";
import { MdAccessTime, MdEmail, MdLocationOn, MdPhone } from "react-icons/md";

const Footer = () => {
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");

	const validateEmail = email => {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	};

	const handleSubmit = async e => {
		e.preventDefault();
		setMessage("");

		if (!validateEmail(email)) {
			setMessage("Podaj poprawny adres e-mail.");
			return;
		}
		try {
			const res = await fetch("http://localhost:5000/api/subscribe", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ email }),
			});

			const data = await res.json();
			if (res.ok) {
				setMessage(data.message);
				setEmail("");
			} else {
				setMessage(data.message || "Coś poszło nie tak");
			}
		} catch {
			setMessage("Błąd połączenia z serwerem");
		}
	};

	const socialLinks = [
		{
			icon: <FaFacebookF className='text-lg' />,
			label: "Facebook",
			href: "https://www.facebook.com/profile.php?id=100094649514995",
		},
		{
			icon: <FaInstagram className='text-lg' />,
			label: "Instagram",
			href: "https://www.instagram.com/amkosmetologia",
		},
	];
	const quickLinks = [
		{ text: "Strona główna", href: "#" },
		{ text: "O Nas ", href: "#about" },
		{ text: "Usługi", href: "#services" },
		{ text: "Nasi Specjaliści", href: "#specialists" },
		{ text: "Kontakt", href: "#contact" },
		{
			text: "Booksy-rezerwacja",
			href: "https://booksy.com/pl-pl/292112_kosmetologia-agnieszka-micka-matuszczyk_salon-kosmetyczny_12514_zawiercie?do=invite&_branch_match_id=1387489543725359811&utm_medium=profile_share_from_target_type&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXT07J0UvKz88urtRLzs%2FVT80zTwlJqfAoC06yrytKTUstKsrMS49PKsovL04tsnXOKMrPTQUAJokJ3zwAAAA%3D",
		},
	];
	const contactInfo = [
		{
			icon: (
				<MdLocationOn className='text-pink-500 text-xl mt-1 flex-shrink-0' />
			),
			content: (
				<a href='#' className='text-gray-400 hover:text-pink-500 transition'>
					Zaparkowa 58A, 42-400 Zawiercie
				</a>
			),
		},
		{
			icon: <MdPhone className='text-pink-500 text-xl mt-1 flex-shrink-0' />,
			content: (
				<a href='#' className='text-gray-400 hover:text-pink-500 transition'>
					+48 533 846 775
				</a>
			),
		},
		{
			icon: <MdEmail className='text-pink-500 text-xl mt-1 flex-shrink-0' />,
			content: (
				<a href='#' className='text-gray-400 hover:text-pink-500 transition'>
					agnieszka@amkosmetologia.pl
				</a>
			),
		},
		{
			icon: (
				<MdAccessTime className='text-pink-500 text-xl mt-1 flex-shrink-0' />
			),
			content: (
				<a href='#' className='text-gray-400 hover:text-pink-500 transition'>
					Po, Cz, Pi: 10:00 - 18:00 Wt, Śr: 12:00 - 20:00 Sob: 10:00 - 14:00
				</a>
			),
		},
	];
	const legalLinks = [
		{ text: "Privacy Policy", href: "#" },
		{ text: "Terms of Service", href: "#" },
		{ text: "Sitemap", href: "#" },
	];
	return (
		<footer className='bg-gray-900 text-white pt-16 pb-8'>
			<div className='container mx-auto px-4'>
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12'>
					<section className='lg:col-span-2'>
						<header className='flex items-center mb-6'>
							<FaClinicMedical
								className='text-3xl text-pink-500 mr-3'
								aria-hidden='true'
							/>
							<h2 className='text-2xl font-bold'>AM Kosmetologia</h2>
						</header>
						<p className='text-gray-400 mb-6'>
							Profesjonalna pielęgnacja skóry i zabiegi kosmetyczne dostosowane
							do Twoich potrzeb. Oferujemy szeroki zakres usług, aby pomóc Ci
							wyglądać i czuć się najlepiej.
						</p>
						<nav aria-label='Social media links'>
							<ul className='flex space-x-4'>
								{socialLinks.map((item, index) => (
									<li key={index}>
										<a
											href={item.href}
											className='bg-gray-800 hover:bg-pink-600 w-10 h-10 rounded-full
                                    flex items-center justify-center transition'
											aria-label={item.label}>
											{item.icon}
										</a>
									</li>
								))}
							</ul>
						</nav>
					</section>
					<section>
						<h3 className="text-xl font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-1 after:bg-pink-500">
							Szybkie linki
						</h3>
						<nav aria-label='Quick links'>
							<ul className='space-y-3'>
								{quickLinks.map((link, index) => (
									<li key={index}>
										<a
											href={link.href}
											className='text-gray-400 hover:text-pink-500 transition'>
											{link.text}
										</a>
									</li>
								))}
							</ul>
						</nav>
					</section>
					<address>
						<h3 className="text-xl font-bold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-1 after:bg-pink-500">
							Kontakt z Nami
						</h3>
						<ul className='space-y-4'>
							{contactInfo.map((info, index) => (
								<li key={index} className='flex items-start'>
									{info.icon}
									{info.content}
								</li>
							))}
						</ul>
					</address>
				</div>
				<section
					className='bg-gray-800 rounded-xl p-8 mb12'
					aria-labelledby='newsletter-heading'>
					<div className='flex flex-col lg:flex-row items-center justify-between'>
						<div className='mb-6 lg:mb-0 lg:mr-8'>
							<h3 id='newsletter-heading' className='text-xl font-bold mb-2'>
								Zapisz Się na Nasz NewsLetter
							</h3>
							<p className='text-gray-400'>
								Zyskaj dostęp do naszych wyjątkowych ofert
							</p>
						</div>
						<form
							onSubmit={handleSubmit}
							className='flex flex-col sm:flex-row w-full lg:w-auto'
							aria-label='Newsletter sub form'>
							<label className='sr-only'>Twój adres email</label>
							<input
								type='email'
								placeholder='Podaj Twój adres email'
								className='px-6 py-3 rounded-full bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-pink-500 mb-3 sm:mb-0 sm:mr-4 w-full'
								required
								value={email}
								onChange={e => setEmail(e.target.value)}
							/>
							<button
								type='submit'
								className='bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full transition shadow-lg whitespace-nowrap'>
								Zapisz Się
							</button>
							{message && (
								<p className='text-gray-300 mt-3 sm:mt-0 sm:ml-4'>{message}</p>
							)}
						</form>
					</div>
				</section>
				<footer className='pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center'>
					<p className='text-gray-500 text-sm mb-4 md:mb-0'>
						&copy; {new Date().getFullYear()} AM Kosmetologia. Wszelkie prawa
						zastrzeżone.
					</p>
					<nav aria-label='Legal links'>
						<ul className='flex space-x-6'>
							{legalLinks.map((link, index) => (
								<li key={index}>
									<a
										href={link.text}
										className='text-gray-500 hover:text-pink-500 transition text-sm'>
										{link.text}
									</a>
								</li>
							))}
						</ul>
					</nav>
				</footer>
			</div>
		</footer>
	);
};

export default Footer;
