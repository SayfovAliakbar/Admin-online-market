import React, { useState } from 'react'
import { CalendarArrowUp, FolderClosed, House, Pencil, Plus, Tag, Trash,} from 'lucide-react'
import { Link } from 'react-router'
import { useAddCategoryMutation, useDeleteCategorryMutation, useEditCategoryMutation, useGetCategoryQuery,} from '../../../services/userApi'
import { Modal } from 'antd'
import { useTranslation } from 'react-i18next'

const Other = () => {

	const {t, i18n} = useTranslation();
		function TranslateClick(lang) {
			i18n.changeLanguage(lang);
		}

	let { data, refetch } = useGetCategoryQuery()

	let [image, setImage] = useState(null)
	let [name, setName] = useState('')
	let [addCategory] = useAddCategoryMutation()

	const formData = new FormData()
	formData.append('CategoryImage', image)
	formData.append('CategoryName', name)

	const [isModalOpen, setIsModalOpen] = useState(false)
	const showModal = () => {
		setIsModalOpen(true)
	}

	async function handleOk() {
		await addCategory(formData)
		setIsModalOpen(false)
		refetch()
	}

	const handleCancel = () => {
		setIsModalOpen(false)
	}

	let [deleteCategorry] = useDeleteCategorryMutation()
	async function removeCategory(id) {
		await deleteCategorry(id)
		refetch()
	}

	const [isEditModalOpen, setIsEditModalOpen] = useState(false)
	let [idx, setIdx] = useState(null)
	let [editCategoryName, setEditCategoryName] = useState('')
	let [editImg, setEditImg] = useState('')
	let [editCategory] = useEditCategoryMutation()

	const showEditModal = el => {
		setIdx(el.id)
		setEditCategoryName(el.categoryName)
		setEditImg(el.categoryImage)
		setIsEditModalOpen(true)
	}

	async function handleEditOk() {
		const formData = new FormData()
		formData.append('CategoryImage', editImg)
		formData.append('Id', idx)
		formData.append('CategoryName', editCategoryName)

		await editCategory(formData)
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
					onOk={handleOk}
					onCancel={handleCancel}
				>
					<input type='file' onChange={e => setImage(e.target.files[0])} />

					<input
						type='text'
						className='flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition w-[100%]'
						value={name}
						onChange={e => setName(e.target.value)}
					/>
				</Modal>

				<Modal
					title='Basic Modal'
					closable={{ 'aria-label': 'Custom Close Button' }}
					open={isEditModalOpen}
					onOk={handleEditOk}
					onCancel={handleEditCancel}
				>
					<input type='file' onChange={e => setEditImg(e.target.files[0])} />
					<input
						type='text'
						value={editCategoryName}
						onChange={e => setEditCategoryName(e.target.value)}
						className='flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition'
					/>
				</Modal>

				<div className='p-[25px] w-[100%]'>
					<div className='flex justify-around lg:justify-between items-center flex-wrap gap-[25px]'>
						<div className='flex items-center'>
							<p className='text-[#1D4ED8] bg-[#DBEAFE] px-[20px] py-[7px] rounded-[10px]'>
								{t("Example.17")}
							</p>
							<Link to={'/brand'}>
								<p className='px-[20px] py-[7px]'>{t("Example.18")}</p>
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

					<div className='mt-12 grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
						{data?.data?.map(el => (
							<div
								key={el.id}
								className='bg-white shadow-lg rounded-xl overflow-hidden transition hover:scale-[1.02] duration-300'
							>
								<div className='relative'>
									<img
										src={`https://store-api.softclub.tj/images/${el.categoryImage}`}
										alt={el.categoryName}
										className='w-full h-40 object-cover'
									/>
									<div className='absolute top-2 right-2 flex gap-2'>
										<button
											onClick={() => removeCategory(el.id)}
											className='bg-red-500 hover:bg-red-600 text-white p-1 rounded-full'
										>
											<Trash size={18} />
										</button>
										<button
											onClick={() => showEditModal(el)}
											className='bg-blue-500 hover:bg-blue-600 text-white p-1 rounded-full'
										>
											<Pencil size={18} />
										</button>
									</div>
								</div>
								<div className='p-4 text-center font-semibold text-gray-800'>
									{el.categoryName}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}

export default Other
