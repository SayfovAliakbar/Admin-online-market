import React, { useState } from 'react'
import { Card, Modal, Tooltip } from 'antd'
import {
	CalendarArrowUp,
	FolderClosed,
	House,
	Pencil,
	Plus,
	Tag,
	Trash,
} from 'lucide-react'
import { Link } from 'react-router'
import {
	useAddBrandMutation,
	useDeleteBrandMutation,
	useEditBrandMutation,
	useGetBrandQuery,
} from '../../../services/userApi'
import { useTranslation } from 'react-i18next'

const Brand = () => {

	const {t, i18n} = useTranslation();
		function TranslateClick(lang) {
			i18n.changeLanguage(lang);
		}

	let { data, refetch } = useGetBrandQuery()

	const [isModalOpen, setIsModalOpen] = useState(false)
	let [addBrandName, setAddBrandName] = useState('')
	let [addBrand] = useAddBrandMutation()
	const showModal = () => {
		setIsModalOpen(true)
	}

	async function handleOk(name) {
		await addBrand(name)
		setIsModalOpen(false)
		refetch()
	}

	const handleCancel = () => {
		setIsModalOpen(false)
	}

	let [deleteBrand] = useDeleteBrandMutation()

	async function removeBrand(id) {
		await deleteBrand(id)
		refetch()
	}

	let [editBrand] = useEditBrandMutation()
	let [editBrandName, setEditBrandName] = useState('')
	let [idx, setIdx] = useState(null)
	const [isEditModalOpen, setIsEditModalOpen] = useState(false)

	const showEditModal = el => {
		setEditBrandName(el.brandName)
		setIdx(el.id)
		setIsEditModalOpen(true)
	}

	async function handleEditOk() {
		let updatedBrand = {
			Id: idx,
			BrandName: editBrandName,
		}
		await editBrand(updatedBrand)
		setIsEditModalOpen(false)
		refetch()
	}

	const handleEditCancel = () => {
		setIsEditModalOpen(false)
	}

	return (
		<div>
			<div className='flex justify-between flex-col lg:flex-row min-h-screen'>
				<aside className='bg-[#1C2536] text-white p-6 lg:p-12 hidden lg:flex flex-col gap-6 w-full max-w-[250px]'>
					<div className='flex items-center gap-3'>
						<House size={24} />
						<Link to={'/dash'}>
							<p>{t("Example.1")}</p>
						</Link>
					</div>
					<div className='flex items-center gap-3'>
						<CalendarArrowUp />
						<Link to={'/orders'}>
							<p>{t("Example.2")}</p>
						</Link>
					</div>
					<div className='flex items-center gap-3'>
						<Tag />
						<Link to={'/products'}>
							<p>{t("Example.3")}</p>
						</Link>
					</div>
					<div className='flex items-center gap-3'>
						<FolderClosed />
						<Link to={'/other'}>
							<p>{t("Example.4")}</p>
						</Link>
					</div>
				</aside>

				<Modal
					title='Basic Modal'
					closable={{ 'aria-label': 'Custom Close Button' }}
					open={isModalOpen}
					onOk={() => handleOk(addBrandName)}
					onCancel={handleCancel}
				>
					<input
						type='text'
						value={addBrandName}
						onChange={e => setAddBrandName(e.target.value)}
						className='flex-1 px-4 py-3 w-[100%] border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition'
						placeholder='Add Brand Name'
					/>
				</Modal>

				<Modal
					title='Basic Modal'
					closable={{ 'aria-label': 'Custom Close Button' }}
					open={isEditModalOpen}
					onOk={handleEditOk}
					onCancel={handleEditCancel}
				>
					<input
						type='text'
						value={editBrandName}
						onChange={e => setEditBrandName(e.target.value)}
						className='flex-1 px-4 py-3 w-[100%] border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition'
						placeholder='Add Brand Name'
					/>
				</Modal>

				<div className='p-[25px] w-[100%]'>
					<div className='flex justify-around lg:justify-between items-center flex-wrap gap-[25px]'>
						<div className='flex items-center'>
							<p className='px-[20px] py-[7px]'>
								<Link to={'/other'}>{t("Example.17")}</Link>
							</p>
							<Link to={'/brand'}>
								<p className='text-[#1D4ED8] bg-[#DBEAFE] px-[20px] py-[7px] rounded-[10px]'>
									{t("Example.18")}
								</p>
							</Link>
							<Link to={'/sub'}>
								<p className='px-[20px] py-[7px]'>{t("Example.19")}</p>
							</Link>
						</div>
						<button
							className='px-4 py-2 bg-blue-600 text-white rounded-md text-base sm:text-lg flex items-center gap-2'
							onClick={showModal}
						>
							<Plus size={20} /> {t("Example.20")}
						</button>
					</div>

					<div className='relative w-full sm:w-auto mt-[50px]'>
						<input
							type='text'
							placeholder='Search...'
							className='pl-10 pr-4 py-2 sm:py-3 w-full sm:w-64 border rounded-md text-base sm:text-lg'
						/>
						<svg
							className='absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400'
							fill='none'
							stroke='currentColor'
							viewBox='0 0 24 24'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth='2'
								d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
							/>
						</svg>
					</div>

					<div className='mt-[50px] flex justify-around items-center flex-wrap gap-[25px]'>
						{data?.data?.map(el => (
							<div
								key={el.id}
								className='bg-white shadow-md rounded-xl p-4 w-full sm:w-[200px] h-[120px] flex flex-col justify-between transition hover:scale-[1.02]'
							>
								<div className='flex justify-between items-start'>
									<p className='text-lg font-medium text-gray-800'>
										{el.brandName}
									</p>
									<div className='flex gap-2'>
										<button
											className='bg-blue-100 hover:bg-blue-200 text-blue-600 p-1 rounded-full'
											onClick={() => showEditModal(el)}
										>
											<Pencil size={18} />
										</button>
										<button
											className='bg-red-100 hover:bg-red-200 text-red-600 p-1 rounded-full'
											onClick={() => removeBrand(el.id)}
										>
											<Trash size={18} />
										</button>
									</div>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}

export default Brand
