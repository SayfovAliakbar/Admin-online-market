import React from 'react'
import { Link, Outlet } from 'react-router'
import logo from '../../../../shared/images/Group 1116606595 (2).png'
import {
	Bell,
	CalendarArrowUp,
	ChevronDown,
	FolderClosed,
	House,
	Menu,
	Tag,
} from 'lucide-react'
import { Drawer } from 'antd'
import { useTranslation } from 'react-i18next'


const Layout = () => {
	const [open, setOpen] = React.useState(false)

	const showDrawer = () => {
		setOpen(true)
	}

	const {t, i18n} = useTranslation();
		function TranslateClick(lang) {
			i18n.changeLanguage(lang);
		}

	return (
		<div>
			<header className='bg-[#1C2536] text-white flex justify-between items-center lg:px-[15px] px-[5px]'>
				<div className='flex items-center gap-[50px]'>
					<img src={logo} alt='Logo' />
					<input
						type='text'
						placeholder='🔍 Search...'
						className='hidden lg:inline'
					/>
				</div>

				<div className='hidden lg:flex items-center gap-[50px]'>
					<button onClick={()=>TranslateClick('ru')}>Русский</button>
          <button onClick={()=>TranslateClick('en')}>English</button>
					<Bell />
					<div className='flex items-center gap-[20px]'>
						<p className='px-[11px] py-[5px] rounded-full bg-[#1FD286]'>A</p>
						<p>Aliakbar Sayfov</p>
						<ChevronDown />
					</div>
				</div>

				<Menu size={36} className='lg:hidden' onClick={showDrawer} />

				<Drawer
					title='Меню'
					placement='right'
					closable
					onClose={() => setOpen(false)}
					open={open}
					bodyStyle={{ backgroundColor: '#1C2536' }} 
          headerStyle={{ backgroundColor: '#1C2536', color: 'white' }} 
				>
					<div className='flex flex-col gap-6 text-white'>
						<div className='flex items-center gap-3'>
							<House size={24} />
							<Link to={'/dash'}>
								<p>Dashboard</p>
								</Link>
						</div>
						<div className='flex items-center gap-3'>
							<CalendarArrowUp />
							<Link to={'/orders'}>Orders</Link>
						</div>
						<div className='flex items-center gap-3'>
							<Tag />
							<Link to={'/products'}>
							  <p>Products</p>
							</Link>
						</div>
						<div className='flex items-center gap-3'>
							<FolderClosed />
							<Link to={'/other'}>
								<p>Other</p>
							</Link>
						</div>
					</div>
				</Drawer>
			</header>

			<main>
				<Outlet />
			</main>

			<footer></footer>
		</div>
	)
}

export default Layout
