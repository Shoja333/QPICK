import { useContext } from 'react'
import { CiHeart } from 'react-icons/ci'
import { FaApple } from 'react-icons/fa'
import { MdDarkMode } from 'react-icons/md'
import { Context } from '../App'
import gray from '../assets/22459-iwt 1.png'
import banner from '../assets/Banner.png'
import like from '../assets/Frame 8.png'
import naushnik from '../assets/Image (1).png'
import naushnik1 from '../assets/Image (2).png'
import naushnik2 from '../assets/Image (3).png'
import apple from '../assets/Image (4).png'
import apple2 from '../assets/Image (5).png'
import apple3 from '../assets/Image (6).png'
import black from '../assets/Image.png'
import ins from '../assets/Instagram.png'
import iphone from '../assets/iPhone-13-Pro-Max-silver-1000x1000 1.png'
import logo from '../assets/logo.png'
import yellow from '../assets/mellow-yellow-1 1.png'
import world from '../assets/RU.png'
import telegram from '../assets/Telegram.png'
import down from '../assets/Vector (1).png'
import basket from '../assets/Vector (2).png'
import star from '../assets/Vector (3).png'
import cellphone from '../assets/Vector.png'
import vk from '../assets/VK.png'
import whatsapp from '../assets/Whatsapp.png'

function App() {
	const { theme, setTheme } = useContext(Context)
	const { lang, setLang } = useContext(Context)
	const text = {
		ru: 'Выбрать модель телефона',
		eng: 'Choose a model of phone',
	}
	const text2 = {
		ru: 'Чехлы',
		eng: 'Cases',
	}
	const text3 = {
		ru: 'Стеклянные',
		eng: 'Glass',
	}
	const text4 = {
		ru: 'Силиконовые',
		eng: 'Silicone',
	}
	const text5 = {
		ru: 'Кожаные',
		eng: 'Leather',
	}
	const text6 = {
		ru: 'Наушники',
		eng: 'Headphones',
	}
	const text7 = {
		ru: 'Беспроводные наушники',
		eng: 'Wireless headphones',
	}
	const text8 = {
		ru: 'Избранное',
		eng: 'Favorites',
	}
	const text9 = {
		ru: 'Корзина',
		eng: 'Basket',
	}
	const text10 = {
		ru: 'Контакты',
		eng: 'Contacts',
	}
	const text11 = {
		ru: 'Условия сервиса',
		eng: 'Terms of service',
	}
	return (
		<>
			{/* Navbar */}
			<div
				style={{
					background: theme === 'light' ? '#EAEAEA' : '#000000',
					color: theme === 'light' ? '#000000' : '#EAEAEA',
				}}
				className='bg-[#EAEAEA] navbar'
			>
				<div className='max-w-[1440px] w-full mx-auto flex items-center relative justify-between '>
					<button
						onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
						className='absolute right-20 lg:right-70'
					>
						<MdDarkMode className='text-3xl' />
					</button>
					<div className='flex gap-20 items-center ml-41 '>
						<img className='w-[105px] h-[50px] -ml-20' src={logo} alt='' />
						<div className='flex gap-2 items-center'>
							<img className='w-[15px] h-[21px] ' src={cellphone} alt='' />
							<a
								href='#'
								style={{ color: theme === 'light' ? '#000000' : '#FFFFFF' }}
								className='font-[500] hidden lg:block text-[15px] text-[#101010]'
							>
								{text[lang]}
							</a>
							<img className='w-[8px] h-[5px] ' src={down} alt='' />
						</div>
					</div>
					<div className=' gap-2 items-center mr-45 hidden lg:flex'>
						<img src={like} alt='' />
						<img src={basket} className='w-[23.2px] h-[23.2px]' alt='' />
					</div>
				</div>
			</div>
			{/* BackGround */}
			<div
				style={{
					background: theme === 'light' ? '#EAEAEA' : '#000000',
					color: theme === 'light' ? '#000000' : '#EAEAEA',
				}}
				className='bg-[#EAEAEA] none lg:block'
			>
				<div className='max-w-[1440px] justify-center flex  none lg:block relative w-full mx-auto'>
					<img src={banner} className='hidden lg:block ml-35' alt='' />
					<img src={iphone} className='absolute hidden lg:block -top-7.5 right-70' alt='' />
				</div>
			</div>
			{/* Chexol */}
			<div
				className='bg-[#EAEAEA]'
				style={{
					background: theme === 'light' ? '#EAEAEA' : '#000000',
					color: theme === 'light' ? '#000000' : '#EAEAEA',
				}}
			>
				<div className='max-w-[1440px] w-full mx-auto flex flex-col gap-5'>
					<div>
						<h2 className='font-[600]  text-[20px]  text-[#838383] ml-20 lg:ml-40 mt-10'>
							{' '}
							{text2[lang]}
						</h2>
					</div>
					<div className=' gap-10 justify-center block lg:flex items-center'>
						<div
							className='bg-[#FFFFFF] w-[350px] justify-self-center lg:items-center h-[407.65px] items-center justify-center  rounded-[30px]  flex-col gap-2 mt-5 pt-10  lg:flex '
							style={{ boxShadow: ' 0px 0px 20px 0px #0000001A' }}
						>
							<img src={gray} className='w-[151px] h-[292px] justify-self-center' alt='' />
							<p className='font-[600] text-[17px] justify-self-center text-[#1C1C27]'>
								{text3[lang]}
							</p>
						</div>
						<div
							className='bg-[#FFFFFF] justify-self-center mt-5 w-[350px] h-[407.65px] items-center justify-center rounded-[30px] flex flex-col gap-2'
							style={{ boxShadow: ' 0px 0px 20px 0px #0000001A' }}
						>
							<img src={yellow} className='w-[151px] h-[292px]' alt='' />
							<p className='font-[600] text-[17px] text-[#1C1C27]'>
								{text4[lang]}
							</p>
						</div>
						<div
							className='bg-[#FFFFFF] w-[350px] mt-5 justify-self-center h-[407.65px] items-center justify-center rounded-[30px] flex flex-col gap-2'
							style={{ boxShadow: ' 0px 0px 20px 0px #0000001A' }}
						>
							<img src={black} className='w-[151px] h-[292px]' alt='' />
							<p className='font-[600] text-[17px] text-[#1C1C27]'>
								{text5[lang]}
							</p>
						</div>
					</div>
				</div>
			</div>
			{/* Naushnik */}
			<div
				className='bg-[#EAEAEA]'
				style={{
					background: theme === 'light' ? '#EAEAEA' : '#000000',
					color: theme === 'light' ? '#000000' : '#EAEAEA',
				}}
			>
				<div className='max-w-[1440px] w-full mx-auto'>
					<div>
						<h2 className='font-[600] text-[20px] text-[#838383] ml-20 lg:ml-40 pt-10 py-10'>
							{text6[lang]}
						</h2>
					</div>
					<div className='flex  flex-col gap-10'>
						<div className='block lg:flex   gap-10 justify-center items-center'>
							<div className=''>
								<div
									className='w-[350px] justify-self-center h-[407.65px] relative rounded-[30px] bg-[#FFFFFF]'
									style={{ boxShadow: '0px 0px 20px 0px #0000001A' }}
								>
									<CiHeart className='absolute text-3xl top-5 left-5' />
									<div className='flex flex-col gap-15 items-center justify-center'>
										<img
											src={naushnik}
											className='w-[219.61px] mt-5  h-[237px] justify-self-center'
											alt=''
										/>
										<div className='flex  items-center'>
											<div className='flex gap-4 mr-10 flex-col'>
												<h2 className='font-[600] text-[17px] text-[#1C1C27] '>
													Apple BYZ S852I
												</h2>
												<div className='flex gap-2'>
													<img src={star} alt='' />
													<p className='font-[600] text-[17px] text-[#838383]'>
														4.7
													</p>
												</div>
											</div>
											<div className='flex flex-col pr-10'>
												<p className='text-[19.17px] font-[600] text-[#DF6464]'>
													2927 ₸
												</p>
												<strike className='text-[14.38px] font-[600] text-[#AAAAAA]'>
													3527 ₸
												</strike>
											</div>
											<div>
												<h2 className='text-[#DF6464] mb-5 font-[600] text-[16.29px]'>
													-20%
												</h2>
											</div>
										</div>
									</div>
								</div>
							</div>
							<div
								className='w-[350px] justify-self-center h-[407.65px] mt-10 lg:mt-0 relative rounded-[30px] bg-[#FFFFFF]'
								style={{ boxShadow: '0px 0px 20px 0px #0000001A' }}
							>
								<CiHeart className='absolute text-3xl top-5 left-5' />
								<div className='flex flex-col gap-15 items-center justify-center'>
									<img
										src={naushnik1}
										className='w-[219.61px] mt-5  h-[237px] justify-self-center'
										alt=''
									/>
									<div className='flex justify-between items-center'>
										<div className='flex gap-4 mr-30 flex-col'>
											<h2 className='font-[600] text-[17px] text-[#1C1C27] '>
												Apple EarPods
											</h2>
											<div className='flex gap-2'>
												<img src={star} alt='' />
												<p className='font-[600] text-[17px] text-[#838383]'>
													4.5
												</p>
											</div>
										</div>
										<div className='flex flex-col '>
											<p className='text-[17px] font-[600] text-[#FFA542]'>
												2327 ₸
											</p>
										</div>
									</div>
								</div>
							</div>
							<div
								className='w-[350px] justify-self-center h-[407.65px] relative mt-10 lg:mt-0 rounded-[30px] bg-[#FFFFFF]'
								style={{ boxShadow: '0px 0px 20px 0px #0000001A' }}
							>
								<CiHeart className='absolute text-3xl top-5 left-5' />
								<div className='flex flex-col gap-15 items-center justify-center'>
									<img
										src={naushnik2}
										className='w-[219.61px] mt-5  h-[237px] justify-self-center'
										alt=''
									/>
									<div className='flex justify-between items-center'>
										<div className='flex gap-4 mr-30 flex-col'>
											<h2 className='font-[600] text-[17px] text-[#1C1C27] '>
												Apple EarPods
											</h2>
											<div className='flex gap-2'>
												<img src={star} alt='' />
												<p className='font-[600] text-[17px] text-[#838383]'>
													4.5
												</p>
											</div>
										</div>
										<div className='flex flex-col '>
											<p className='text-[17px] font-[600] text-[#FFA542]'>
												2327 ₸
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div className='block lg:flex  gap-10 justify-center items-center'>
							<div className=''>
								<div
									className='w-[350px] justify-self-center  h-[407.65px] relative rounded-[30px] bg-[#FFFFFF]'
									style={{ boxShadow: '0px 0px 20px 0px #0000001A' }}
								>
									<CiHeart className='absolute text-3xl top-5 left-5' />
									<div className='flex flex-col gap-15 items-center justify-center'>
										<img
											src={naushnik}
											className='w-[219.61px] mt-5  h-[237px] justify-self-center'
											alt=''
										/>
										<div className='flex justify-between items-center'>
											<div className='flex gap-4 mr-30 flex-col'>
												<h2 className='font-[600] text-[17px] text-[#1C1C27] '>
													Apple BYZ S852I
												</h2>
												<div className='flex gap-2'>
													<img src={star} alt='' />
													<p className='font-[600] text-[17px] text-[#838383]'>
														4.7
													</p>
												</div>
											</div>
											<div className='flex flex-col '>
												<p className='text-[17px] font-[600] text-[#FFA542]'>
													2927 ₸
												</p>
												<strike className='text-[13px] font-[600] text-[#FFCE7F]'>
													3527 ₸
												</strike>
											</div>
										</div>
									</div>
								</div>
							</div>
							<div
								className='w-[350px] justify-self-center mt-10 lg:mt-0  h-[407.65px] relative rounded-[30px] bg-[#FFFFFF]'
								style={{ boxShadow: '0px 0px 20px 0px #0000001A' }}
							>
								<CiHeart className='absolute text-3xl top-5 left-5' />
								<div className='flex flex-col gap-15 items-center justify-center'>
									<img
										src={naushnik1}
										className='w-[219.61px] mt-5  h-[237px] justify-self-center'
										alt=''
									/>
									<div className='flex justify-between items-center'>
										<div className='flex gap-4 mr-30 flex-col'>
											<h2 className='font-[600] text-[17px] text-[#1C1C27] '>
												Apple EarPods
											</h2>
											<div className='flex gap-2'>
												<img src={star} alt='' />
												<p className='font-[600] text-[17px] text-[#838383]'>
													4.5
												</p>
											</div>
										</div>
										<div className='flex flex-col '>
											<p className='text-[17px] font-[600] text-[#FFA542]'>
												2327 ₸
											</p>
										</div>
									</div>
								</div>
							</div>
							<div
								className='w-[350px] justify-self-center h-[407.65px] mt-10 lg:mt-0 relative rounded-[30px] bg-[#FFFFFF]'
								style={{ boxShadow: '0px 0px 20px 0px #0000001A' }}
							>
								<CiHeart className='absolute text-3xl top-5 left-5' />
								<div className='flex flex-col gap-15 items-center justify-center'>
									<img
										src={naushnik2}
										className='w-[219.61px] mt-5  h-[237px] justify-self-center'
										alt=''
									/>
									<div className='flex justify-between items-center'>
										<div className='flex gap-4 mr-30 flex-col'>
											<h2 className='font-[600] text-[17px] text-[#1C1C27] '>
												Apple EarPods
											</h2>
											<div className='flex gap-2'>
												<img src={star} alt='' />
												<p className='font-[600] text-[17px] text-[#838383]'>
													4.5
												</p>
											</div>
										</div>
										<div className='flex flex-col '>
											<p className='text-[17px] font-[600] text-[#FFA542]'>
												2327 ₸
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			{/* Naushnik2 */}
			<div
				className='bg-[#EAEAEA]'
				style={{
					background: theme === 'light' ? '#EAEAEA' : '#000000',
					color: theme === 'light' ? '#000000' : '#EAEAEA',
				}}
			>
				<div className='w-full max-w-[1440px] mx-auto'>
					<div>
						<h2 className='font-[600]  text-[20px] text-[#838383] ml-20 lg:ml-40 py-10'>
							{text7[lang]}
						</h2>
					</div>
					<div className=' gap-10 justify-center block lg:flex items-center'>
						<div className=''>
							<div
								className='w-[350px] h-[407.65px] justify-self-center relative rounded-[30px] bg-[#FFFFFF]'
								style={{ boxShadow: '0px 0px 20px 0px #0000001A' }}
							>
								<CiHeart className='absolute text-3xl top-5 left-5' />
								<FaApple className='absolute text-3xl top-5 right-5' />
								<div className='flex flex-col gap-15 items-center justify-center'>
									<img
										src={apple}
										className='w-[219.61px] mt-5  h-[237px] justify-self-center'
										alt=''
									/>
									<div className='flex justify-between items-center'>
										<div className='flex gap-4 mr-30 flex-col'>
											<h2 className='font-[600] text-[17px] text-[#1C1C27] '>
												Apple AirPods
											</h2>
											<div className='flex gap-2'>
												<img src={star} alt='' />
												<p className='font-[600] text-[17px] text-[#838383]'>
													4.7
												</p>
											</div>
										</div>
										<div className='flex flex-col '>
											<p className='text-[17px] font-[600] text-[#FFA542]'>
												9527 ₸
											</p>
										</div>
									</div>
								</div>
							</div>
						</div>
						<div
							className='w-[350px] h-[407.65px] relative rounded-[30px] mt-10 lg:mt-0 justify-self-center bg-[#FFFFFF]'
							style={{ boxShadow: '0px 0px 20px 0px #0000001A' }}
						>
							<CiHeart className='absolute text-3xl top-5 left-5' />
							<div className='flex flex-col gap-15 items-center justify-center'>
								<img
									src={apple2}
									className='w-[219.61px] mt-5  h-[237px] justify-self-center'
									alt=''
								/>
								<div className='flex justify-between items-center'>
									<div className='flex gap-4 mr-30 flex-col'>
										<h2 className='font-[600] text-[17px] text-[#1C1C27] '>
											GERLAX GH-04
										</h2>
										<div className='flex gap-2'>
											<img src={star} alt='' />
											<p className='font-[600] text-[17px] text-[#838383]'>
												4.7
											</p>
										</div>
									</div>
									<div className='flex flex-col '>
										<p className='text-[17px] font-[600] text-[#FFA542]'>
											6527 KZT
										</p>
									</div>
								</div>
							</div>
						</div>
						<div
							className='w-[350px] h-[407.65px] relative rounded-[30px] justify-self-center mt-10 lg:mt-0 bg-[#FFFFFF]'
							style={{ boxShadow: '0px 0px 20px 0px #0000001A' }}
						>
							<CiHeart className='absolute text-3xl top-5 left-5' />
							<div className='flex flex-col gap-15 items-center justify-center'>
								<img
									src={apple3}
									className='w-[219.61px] mt-5  h-[237px] justify-self-center'
									alt=''
								/>
								<div className='flex justify-between items-center'>
									<div className='flex gap-4 mr-30 flex-col'>
										<h2 className='font-[600] text-[17px] text-[#1C1C27] '>
											BOROFONE BO4
										</h2>
										<div className='flex gap-2'>
											<img src={star} alt='' />
											<p className='font-[600] text-[17px] text-[#838383]'>
												4.7
											</p>
										</div>
									</div>
									<div className='flex flex-col '>
										<p className='text-[17px] font-[600] text-[#FFA542]'>
											7527 KZT
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			{/* Footer */}
			<div
				className='bg-[#EAEAEA] pt-20'
				style={{
					background: theme === 'light' ? '#EAEAEA' : '#000000',
					color: theme === 'light' ? '#000000' : '#EAEAEA',
				}}
			>
				<div className='max-w-[1440px] w-full mx-auto'>
					<div
						className='h-[149px] justify-between items-center rounded-tl-[30px] rounded-tr-[30px] bg-[#FFFFFF] block lg:flex'
						style={{ boxshadow: '0px 0px 20px #0000001A' }}
					>
						<div className='mb-15  pt-5 ml-5'>
							<img src={logo} alt='' />
						</div>
						<div>
							<ul className='flex gap-2 flex-col font-[400] text-[17px] pr-10 ml-10 mb-5  text-[#000000]'>
								<li>
									<a href='#'>{text8[lang]}</a>
								</li>
								<li>
									<a href='#'>{text9[lang]}</a>
								</li>
								<li>
									<a href='#'>{text10[lang]}</a>
								</li>
							</ul>
						</div>
						<div className='flex flex-col gap-10 w-[10] ml-10 '>
							<a className=' font-[400] text-[17px] text-[#000000]' href='#'>
								{text11[lang]}
							</a>
							<div className='flex gap-3'>
								<img src={world} alt='' />
								<button
									className='font-[500] hover:text-[#FFA542] text-[15px] text-[#101010]'
									href='#'
								>
									Каз
								</button>
								<button
									className='font-[500] hover:text-[#FFA542] text-[15px] text-[#101010]'
									href='#'
									onClick={() => setLang('ru')}
								>
									Рус
								</button>
								<button
									className='font-[500] hover:text-[#FFA542] text-[15px] text-[#101010]'
									href='#'
									onClick={() => setLang('eng')}
								>
									Eng
								</button>
							</div>
						</div>
						<div className='flex py-5 gap-5 items-center mb-10 mr-10 mt-5 ml-10 '>
							<a href='#'>
								<img src={vk} alt='' />
							</a>
							<a href='#'>
								<img src={ins} alt='' />
							</a>
							<a href='#'>
								<img src={telegram} alt='' />
							</a>
							<a href='#'>
								<img src={whatsapp} alt='' />
							</a>
						</div>
					</div>
				</div>
			</div>
		</>
	)
}

export default App
