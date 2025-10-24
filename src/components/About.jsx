import React from "react";
import { FaAward, FaClinicMedical, FaHeart, FaUserMd } from "react-icons/fa";
import aboutImage from "../assets/s2.png";

const About = () => {
	const stats = [
		{
			value: "3+",
			label: "Lat Doświadczenia",
			icon: <FaAward className='text-pink-500' aria-hidden='true' />,
		},
		{
			value: "2500+",
			label: "Zadowolonych Klientów",
			icon: <FaHeart className='text-pink-500' aria-hidden='true' />,
		},
		{
			value: "15+",
			label: "Specjalistów",
			icon: <FaUserMd className='text-pink-500' aria-hidden='true' />,
		},
		{
			value: "10+",
			label: "Zabiegów Dziennie",
			icon: <FaClinicMedical className='text-pink-500' aria-hidden='true' />,
		},
	];

	const approachItems = [
		{
			icon: <FaHeart className='text-pink-600' aria-hidden='true' />,
			text: "Dbamy o Twoje naturalne piękno z sercem i pasją.",
		},
		{
			icon: <FaUserMd className='text-pink-600' aria-hidden='true' />,
			text: "Profesjonalizm i najwyższa jakość to fundament naszych usług.",
		},
		{
			icon: <FaClinicMedical className='text-pink-600' aria-hidden='true' />,
			text: "Nowoczesne technologie i indywidualne podejście dla Twojego zdrowia i urody.",
		},
	];
	return (
		<div>
			<section
				id='about'
				className='py-14 overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100'>
				<div className='container mx-auto px-4'>
					<article
						data-aos='fade-up'
						data-aos-delay='400'
						className='flex flex-col lg:flex-row items-center gap-12'>
						<figure className='lg:w-5/12 relative'>
							<div className='relative z-10 rounded-2xl overflow-hidden shadow-2xl w-full max-w-md mx-auto'>
								<img
									src={aboutImage}
									className='w-full h-auto object-cover aspect-[4/5]'
									loading='lazy'
									alt='zabieg kosmetologiczny'
								/>
								<div className='absolute inset-0 bg-gradient-to-t from-black/40 to-transparent aria-hidden="true"'></div>
							</div>
							<span
								className='hidden lg:block absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-pink-500 opacity-20 z-0'
								aria-hidden='true'></span>
							<span
								className='hidden lg:block absolute -top-8 -right-8 w-40 h-40 rounded-full bg-pink-600 opacity-20 z-0'
								aria-hidden='true'></span>
							<aside className='absolute bottom-5 -right-5 bg-white p-3 rounded-xl shadow-lg z-20'>
								<strong className='text-2xl font-bold text-pink-600'>3+</strong>
								<small className='block text-xs font-medium text-gray-600'>
									Lat Doświadczenia
								</small>
							</aside>
						</figure>
						<div data-aos='fade-up' data-aos-delay='600' className='lg:w-7/12'>
							<header>
								<h2 className='text-3xl md:text-4xl font-bold text-gray-800 mb-6'>
									O nas{" "}
									<span className='text-pink-600'>
										<i>AM Kosmetologia</i>
									</span>
								</h2>
								<p className='text-lg text-gray-600 mb-6'>
									Dbamy o przyjazną atmosferę, aby każda wizyta była dla Ciebie
									nie tylko okazją do poprawy wyglądu, ale także chwilą
									odpoczynku i odprężenia. Zapraszamy do umówienia się na
									konsultację, podczas której indywidualnie dobierzemy najlepsze
									rozwiązania, odpowiadające Twoim oczekiwaniom i stylowi życia.
									<p className='mt-2 font-bold'>
										Razem odkryjemy naturalne piękno, które masz w sobie.
									</p>
								</p>
							</header>
							<section className='m-8'>
								<h3 className='text-xl font-semibold text-gray-800 mb-4'>
									Nasza Filozofia
								</h3>
								<ul className='space-y-3'>
									{approachItems.map((item, index) => (
										<li key={index} className='flex items-start'>
											<figure className='bg-pink-100 p-1 rounded-full mr-3'>
												{item.icon}
											</figure>
											<p className='text-gray-700'>{item.text}</p>
										</li>
									))}
								</ul>
							</section>
							<section className='grid grid-cols-2 gap-4 mb-8'>
								{stats.map((item, index) => (
									<article
										key={index}
										className='bg-white p-4 rounded-lg shadow-sm flex items-center'>
										<figure className='mr-3'>{item.icon}</figure>
										<div>
											<strong className='text-sm text-gray-800 font-bold'>
												{item.value}
											</strong>
											<p className='text-sm sm:text-2xs text-gray-600'>
												{item.label}
											</p>
										</div>
									</article>
								))}
							</section>
							<nav>
								<a
									href='#'
									className='inline-block bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-full transition shadow-md focus:outline-none focus:ring-2 focus:ring-pink-800 focus:ring-offset-2'>
									Poznaj Naszych Specjalistów
								</a>
							</nav>
						</div>
					</article>
					<aside className='mt-20 bg-white rounded-2xl p-8 md:p-12 shadow-lg relative overflow-hidden'>
						<span
							className='absolute -top-12 -right-20 w-64 h-64 rounded-full bg-pink-500 opacity-40'
							aria-hidden='true'></span>
						<div className='relative z-10'>
							<h3 className='text-2xl font-bold text-gray-800 mb-6'>
								Nasza Misja
							</h3>
							<blockquote className='text-lg text-gray-700 mb-6'>
								Piękno kobiety tkwi w jej blasku – w naturalnej harmonii, którą
								pielęgnujemy z miłością i profesjonalizmem, aby każdy jej dzień
								był pełen pewności, zdrowia i promiennego uśmiechu. Naszym celem
								jest wydobycie tego światła, ukrytego wewnątrz, poprzez
								indywidualne podejście i troskę o każdy detal. Wierzymy, że
								prawdziwe piękno rozkwita wtedy, gdy łączy się wewnętrzną siłę z
								zewnętrzną świeżością i harmonią.
							</blockquote>
							<figure className='flex items-center'>
								<div className='w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center mr-4'>
									<FaUserMd className='text-pink-600' aria-hidden='true' />
								</div>
								<figcaption>
									<cite className='font-semibold text-gray-800 not-italic'>
										mgr Agnieszka Mićka-Matuszczyk
									</cite>
									<p>magister kosmetologii i założyciel</p>
								</figcaption>
							</figure>
						</div>
					</aside>
				</div>
			</section>
		</div>
	);
};

export default About;
