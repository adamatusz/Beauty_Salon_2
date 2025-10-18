import SpecialistsImg from "../assets/specialistsImg.png";
import SpecialistsImg1 from "../assets/specialistsImg1.png";
import SpecialistsImg2 from "../assets/specialistsImg2.png";
import { FaQuoteLeft, FaRegStar, FaStar } from "react-icons/fa6";

const Specialists = () => {
	const specialists = [
		{
			id: 1,
			name: "mgr Agnieszka Mićka-Matuszczyk",
			role: "Kosmetolog",
			image: SpecialistsImg,
			bio: "Absolwentka Akademii Górnośląskiej, magister kosmetologii. Ukończyła studia podyplomowe z kosmetologii estetycznej i trenera linergisty. Łączy pielęgnację z estetyką, wierząc w harmonię i naturę. Jest wizytówką swojego salonu - korzysta z zabiegów, które poleca. Jej misją jest podkreślanie naturalnego piękna.",
			rating: 5,
			specialties: [
				"Zabiegi pielęgnacyjne",
				"Peelingi chemiczne",
				"Kosmetologia estetyczna",
				"Modelowanie ust",
				"Oczyszczanie wodorowe",
				"Mezoterapia igłowa i mikroigłowa",
				"Stymulatory tkankowe",
			],
		},
		{
			id: 2,
			name: "Monika Kieras",
			role: "Stylistka paznokci",
			image: SpecialistsImg1,
			bio: "Niezastąpiona stylistka paznokci i doświadczona specjalistka podologii. Z pasją dba o zdrowie i estetykę stóp, łącząc piękno z komfortem. Wykonuje manicure hybrydowy, stylizacje żelowe i klasyczne. Pełna energii, stale doskonali swoje umiejętności i śledzi najnowsze trendy. Każdą stylizację tworzy z dbałością o detale i potrzeby Klientki. Jej profesjonalizm i precyzja gwarantują perfekcyjny efekt przy każdym zabiegu.",
			rating: 5,
			specialties: [
				"Manicure klasyczny, hybrydowy, żelowy",
				"Ombre",
				"One stroke",
				"Manicure jelly",
				"Przedłużanie paznokci",
				"Pedicure",
				"Manicure french",
				"Zdobienia 3D",
				"Cat eye",
			],
		},
		{
			id: 3,
			name: "Magdalena Kancelarczyk",
			role: "Stylistka paznokci",
			image: SpecialistsImg2,
			bio: "Spokojna i niezwykle precyzyjna stylistka paznokci, która wnosi harmonię do naszego zespołu. Ceni estetykę, indywidualne podejście i perfekcję w każdym detalu. Specjalizuje się w wymagających zdobieniach, w tym efektownych stylizacjach 3D wykonywanych z pasją i precyzją. Cierpliwa i serdeczna, tworzy atmosferę relaksu i zaufania. Jej prace charakteryzuje jakość i dbałość o najmniejszy szczegół.",
			rating: 5,
			specialties: [
				"Manicure klasyczny, hybrydowy, żelowy",
				"Ombre",
				"One stroke",
				"Manicure jelly",
				"Przedłużanie paznokci",
				"Pedicure",
				"Manicure french",
				"Zdobienia 3D",
				"Cat eye",
			],
		},
	];
	const renderStars = rating => {
		return [...Array(5)].map((_, i) =>
			i < rating ? (
				<FaStar key={i} className='text-yellow-400 inline' aria-hidden='true' />
			) : (
				<FaRegStar
					key={i}
					className='text-yellow-400 inline'
					aria-hidden='true'
				/>
			)
		);
	};

	return (
		<section
			className='py-20 overflow-hidden bg-gradient-to-r from-pink-100 to-purple-100'
			id='specialists'
			aria-labelledby='specialists-heading'>
			<div className='container mx-auto px-4'>
				{/* Section Header */}
				<header className='text-center mb-16 relative'>
					<span
						className='absolute -top-10 left-1/2 transform -translate-x-1/2 w-20 h-20 rounded-full bg-pink-100 opacity-30 z-0'
						aria-hidden='true'></span>
					<h2
						id='specialists-heading'
						className='text-3xl md:text-4xl font-bold text-gray-800 mb-4 relative z-10'>
						Poznaj <span className='text-pink-600'>Naszych Specjalistów</span>
					</h2>
					<p className='text-lg text-gray-600 max-w-2xl mx-auto relative z-10'>
						Nasi specjaliści, posiadający certyfikaty i uprawnienia, łączą
						wiedzę medyczną z artystyczną wizją, tworząc zabiegi dopasowane do
						indywidualnych potrzeb każdego klienta.
					</p>
					<span
						className='absolute -bottom-6 right-1/4 w-16 h-16 rounded-full bg-purple-100 opacity-20 z-0'
						aria-hidden='true'></span>
				</header>

				{/* Specialists Grid */}
				<ul className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16'>
					{specialists.map(doctor => (
						<li key={doctor.id} className='group relative'>
							<article className='bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 h-full'>
								{/* Doctor Image */}
								<figure className='relative h-80 overflow-hidden'>
									<img
										src={doctor.image}
										alt={`Portrait of ${doctor.name}, ${doctor.role}`}
										className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
										loading='lazy'
									/>
									<span
										className='absolute inset-0 bg-gradient-to-t from-black/60 to-transparent'
										aria-hidden='true'></span>

									{/* Rating Badge */}
									<aside
										className='absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full flex items-center shadow-sm'
										aria-label={`Rating: ${doctor.rating} stars`}>
										{renderStars(doctor.rating)}
										<span className='ml-1 text-sm font-medium'>
											{doctor.rating}.0
										</span>
									</aside>
								</figure>

								{/* Doctor Info */}
								<div className='p-6 relative -mt-10'>
									<div className='bg-pink-50 rounded-lg shadow-md p-6'>
										<header>
											<h3 className='text-xl font-bold text-gray-800 mb-1'>
												{doctor.name}
											</h3>
											<p className='text-pink-600 font-medium mb-3'>
												{doctor.role}
											</p>
										</header>
										<p className='text-gray-600 mb-4'>{doctor.bio}</p>

										{/* Specialties */}
										<ul className='flex flex-wrap gap-2 mb-4'>
											{doctor.specialties.map((spec, i) => (
												<li key={i}>
													<span className='bg-pink-50 text-pink-600 text-xs font-medium px-3 py-1 rounded-full'>
														{spec}
													</span>
												</li>
											))}
										</ul>

										{/* Quote Icon */}
										<figure
											className='absolute -top-6 left-6 bg-pink-600 text-white p-3 rounded-full shadow-lg'
											aria-hidden='true'>
											<FaQuoteLeft className='text-lg' />
										</figure>
									</div>
								</div>
							</article>
						</li>
					))}
				</ul>

				{/* CTA Section */}
				<aside className='bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-8 md:p-12 text-center relative overflow-hidden'>
					<span
						className='absolute -top-20 -left-20 w-40 h-40 rounded-full bg-pink-200 opacity-20'
						aria-hidden='true'></span>
					<span
						className='absolute -bottom-20 -right-20 w-60 h-60 rounded-full bg-purple-200 opacity-20'
						aria-hidden='true'></span>

					<div className='relative z-10'>
						<h3 className='text-2xl md:text-3xl font-bold text-gray-800 mb-6'>
							Gotowa na swoją transformację?
						</h3>
						<p className='text-lg text-gray-600 mb-8 max-w-2xl mx-auto'>
							Umów się na spotkanie, podczas którego z troską zaplanujemy
							najlepszą drogę do osiągnięcia Twoich wymarzonych efektów.
						</p>
						<nav className='flex flex-col sm:flex-row justify-center gap-4'>
							<a
								href='#appointment'
								className='bg-pink-600 hover:bg-pink-700 text-white px-8 py-3 rounded-full transition shadow-lg focus:outline-none focus:ring-2 focus:ring-pink-800 focus:ring-offset-2'
								aria-label='Book a consultation'>
								Zamów konsultację
							</a>
							<a
								href='#contact'
								className='border border-pink-600 text-pink-600 hover:bg-pink-50 px-8 py-3 rounded-full transition focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2'
								aria-label='Contact us'>
								Kontakt
							</a>
						</nav>
					</div>
				</aside>
			</div>
		</section>
	);
};

export default Specialists;
