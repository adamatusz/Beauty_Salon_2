import { FaFacebook, FaInstagram } from "react-icons/fa";


const SocialSidebar = () => {
	return (
		<div
			className='
        hidden md:flex flex-col gap-2 
        fixed top-1/2 -translate-y-1/2 right-0 
        p-2
        bg-themeBgFromLogos/60 backdrop-blur-sm 
        shadow-lg 
        rounded-l-lg 
        z-50 
      '>
			<a
				href='https://www.facebook.com/profile.php?id=100094649514995'
				target='_blank'
				rel='noopener noreferrer'
				aria-label='Przejdź do naszego Facebooka'
				className='
          p-2 /* Padding samej ikonki */
          text-gray-400 hover:text-blue-600 
          transition-colors duration-300 
        '>
				<FaFacebook size={28} />{" "}
			</a>
			<a
				href='https://www.instagram.com/amkosmetologia'
				target='_blank'
				rel='noopener noreferrer'
				aria-label='Przejdź do naszego Instagrama'
				className='
          p-2 /* Padding samej ikonki */
          text-gray-400 hover:text-pink-600 
          transition-colors duration-300 
        '>
				<FaInstagram size={28} />{" "}
			</a>
		</div>
	);
};

export default SocialSidebar;
