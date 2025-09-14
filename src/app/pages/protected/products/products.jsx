import React, { useState } from 'react'
import { CalendarArrowUp, FolderClosed, House, Pencil, Plus, Tag, Trash, } from 'lucide-react'
import { Link } from 'react-router'
import { useDeleteUserMutation, useEditProductMutation, useGetBrandQuery, useGetColorQuery, useGetProductsQuery, useGetSubQuery, } from '../../../services/userApi'
import { Modal, Tooltip } from 'antd'
import './product.css'
import { useTranslation } from 'react-i18next';

const Products = () => {

	const {t, i18n} = useTranslation();
  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }

	const { data, isLoading, refetch } = useGetProductsQuery()
	const [deleteUser] = useDeleteUserMutation()

	async function remove(id) {
		await deleteUser(id)
		refetch()
	}

	const { data: subData } = useGetSubQuery()
	const { data: brandData } = useGetBrandQuery()
	const { data: colorData } = useGetColorQuery()

	const [editProduct] = useEditProductMutation()
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [editProductName, setEditProductName] = useState('')
	const [editBrandId, setEditBrandId] = useState(null)
	const [editColorId, setEditColorId] = useState(null)
	const [editDescription, setEditDescription] = useState('')
	const [editQuantity, setEditQuantity] = useState('')
	const [editPrice, setEditPrice] = useState('')
	const [editDiscount, setEditDiscount] = useState('')
	const [editSubCategoryId, setEditSubCategoryId] = useState('')
	const [idx, setIdx] = useState(null)

	const showModal = e => {
		setEditProductName(e.productName)
		setEditQuantity(e.quantity)
		setEditPrice(e.price)
		setEditDiscount(e.hasDiscount.toString())
		setEditDescription(e.description || '')
		setEditBrandId(e.brandId?.toString() || '')
		setEditColorId(e.colorId?.toString() || '')
		setEditSubCategoryId(e.subCategoryId?.toString() || '')
		setIdx(e.id)
		setIsModalOpen(true)
	}

	async function handleOk() {
		if (!editSubCategoryId) {
			alert('Please select a SubCategory before saving.')
			return
		}

		const updatedProduct = {
			id: idx,
			brandId: editBrandId ? parseInt(editBrandId) : null,
			colorId: editColorId ? parseInt(editColorId) : null,
			productName: editProductName,
			description: editDescription,
			quantity: parseInt(editQuantity),
			code: Math.floor(Math.random() * 10000).toString(),
			price: parseFloat(editPrice),
			hasDiscount: editDiscount === 'true',
			SubcategoryId: parseInt(editSubCategoryId),
		}

		await editProduct(updatedProduct).unwrap()
		refetch()
		setIsModalOpen(false)
	}

	const handleCancel = () => {
		setIsModalOpen(false)
	}

	if (isLoading) {
		return (
			<div className='mt-[18%]'>
				<svg
					aria-label='loader being flipped clockwise and circled by three white curves fading in and out'
					role='img'
					height='56px'
					width='56px'
					viewBox='0 0 56 56'
					class='loader'
				>
					<clipPath id='sand-mound-top'>
						<path
							d='M 14.613 13.087 C 15.814 12.059 19.3 8.039 20.3 6.539 C 21.5 4.789 21.5 2.039 21.5 2.039 L 3 2.039 C 3 2.039 3 4.789 4.2 6.539 C 5.2 8.039 8.686 12.059 9.887 13.087 C 11 14.039 12.25 14.039 12.25 14.039 C 12.25 14.039 13.5 14.039 14.613 13.087 Z'
							class='loader__sand-mound-top'
						></path>
					</clipPath>
					<clipPath id='sand-mound-bottom'>
						<path
							d='M 14.613 20.452 C 15.814 21.48 19.3 25.5 20.3 27 C 21.5 28.75 21.5 31.5 21.5 31.5 L 3 31.5 C 3 31.5 3 28.75 4.2 27 C 5.2 25.5 8.686 21.48 9.887 20.452 C 11 19.5 12.25 19.5 12.25 19.5 C 12.25 19.5 13.5 19.5 14.613 20.452 Z'
							class='loader__sand-mound-bottom'
						></path>
					</clipPath>
					<g transform='translate(2,2)'>
						<g
							transform='rotate(-90,26,26)'
							stroke-linecap='round'
							stroke-dashoffset='153.94'
							stroke-dasharray='153.94 153.94'
							stroke='hsl(0,0%,100%)'
							fill='none'
						>
							<circle
								transform='rotate(0,26,26)'
								r='24.5'
								cy='26'
								cx='26'
								stroke-width='2.5'
								class='loader__motion-thick'
							></circle>
							<circle
								transform='rotate(90,26,26)'
								r='24.5'
								cy='26'
								cx='26'
								stroke-width='1.75'
								class='loader__motion-medium'
							></circle>
							<circle
								transform='rotate(180,26,26)'
								r='24.5'
								cy='26'
								cx='26'
								stroke-width='1'
								class='loader__motion-thin'
							></circle>
						</g>
						<g transform='translate(13.75,9.25)' class='loader__model'>
							<path
								d='M 1.5 2 L 23 2 C 23 2 22.5 8.5 19 12 C 16 15.5 13.5 13.5 13.5 16.75 C 13.5 20 16 18 19 21.5 C 22.5 25 23 31.5 23 31.5 L 1.5 31.5 C 1.5 31.5 2 25 5.5 21.5 C 8.5 18 11 20 11 16.75 C 11 13.5 8.5 15.5 5.5 12 C 2 8.5 1.5 2 1.5 2 Z'
								fill='hsl(var(--hue),90%,85%)'
							></path>

							<g stroke-linecap='round' stroke='hsl(35,90%,90%)'>
								<line
									y2='20.75'
									x2='12'
									y1='15.75'
									x1='12'
									stroke-dasharray='0.25 33.75'
									stroke-width='1'
									class='loader__sand-grain-left'
								></line>
								<line
									y2='21.75'
									x2='12.5'
									y1='16.75'
									x1='12.5'
									stroke-dasharray='0.25 33.75'
									stroke-width='1'
									class='loader__sand-grain-right'
								></line>
								<line
									y2='31.5'
									x2='12.25'
									y1='18'
									x1='12.25'
									stroke-dasharray='0.5 107.5'
									stroke-width='1'
									class='loader__sand-drop'
								></line>
								<line
									y2='31.5'
									x2='12.25'
									y1='14.75'
									x1='12.25'
									stroke-dasharray='54 54'
									stroke-width='1.5'
									class='loader__sand-fill'
								></line>
								<line
									y2='31.5'
									x2='12'
									y1='16'
									x1='12'
									stroke-dasharray='1 107'
									stroke-width='1'
									stroke='hsl(35,90%,83%)'
									class='loader__sand-line-left'
								></line>
								<line
									y2='31.5'
									x2='12.5'
									y1='16'
									x1='12.5'
									stroke-dasharray='12 96'
									stroke-width='1'
									stroke='hsl(35,90%,83%)'
									class='loader__sand-line-right'
								></line>

								<g stroke-width='0' fill='hsl(35,90%,90%)'>
									<path
										d='M 12.25 15 L 15.392 13.486 C 21.737 11.168 22.5 2 22.5 2 L 2 2.013 C 2 2.013 2.753 11.046 9.009 13.438 L 12.25 15 Z'
										clip-path='url(#sand-mound-top)'
									></path>
									<path
										d='M 12.25 18.5 L 15.392 20.014 C 21.737 22.332 22.5 31.5 22.5 31.5 L 2 31.487 C 2 31.487 2.753 22.454 9.009 20.062 Z'
										clip-path='url(#sand-mound-bottom)'
									></path>
								</g>
							</g>

							<g
								stroke-width='2'
								stroke-linecap='round'
								opacity='0.7'
								fill='none'
							>
								<path
									d='M 19.437 3.421 C 19.437 3.421 19.671 6.454 17.914 8.846 C 16.157 11.238 14.5 11.5 14.5 11.5'
									stroke='hsl(0,0%,100%)'
									class='loader__glare-top'
								></path>
								<path
									transform='rotate(180,12.25,16.75)'
									d='M 19.437 3.421 C 19.437 3.421 19.671 6.454 17.914 8.846 C 16.157 11.238 14.5 11.5 14.5 11.5'
									stroke='hsla(0,0%,100%,0)'
									class='loader__glare-bottom'
								></path>
							</g>

							<rect
								height='2'
								width='24.5'
								fill='hsl(var(--hue),90%,50%)'
							></rect>
							<rect
								height='1'
								width='19.5'
								y='0.5'
								x='2.5'
								ry='0.5'
								rx='0.5'
								fill='hsl(var(--hue),90%,57.5%)'
							></rect>
							<rect
								height='2'
								width='24.5'
								y='31.5'
								fill='hsl(var(--hue),90%,50%)'
							></rect>
							<rect
								height='1'
								width='19.5'
								y='32'
								x='2.5'
								ry='0.5'
								rx='0.5'
								fill='hsl(var(--hue),90%,57.5%)'
							></rect>
						</g>
					</g>
				</svg>
			</div>
		)
	}


	return (
		<div className='flex flex-col lg:flex-row min-h-screen'>
			<aside className='bg-[#1C2536] text-white p-6 lg:p-12 hidden lg:flex flex-col gap-6 w-full max-w-[250px]'>
				<NavItem icon={<House />} label={t("Example.1")} to='/dash' />
				<NavItem icon={<CalendarArrowUp />} label={t("Example.2")} to='/orders' />
				<NavItem icon={<Tag />} label={t("Example.3")} to='/products' />
				<NavItem icon={<FolderClosed />} label={t("Example.4")} to='/other' />
			</aside>

			<Modal
				title='Edit Product'
				open={isModalOpen}
				onOk={handleOk}
				onCancel={handleCancel}
			>
				<div className='space-y-4'>
					<Input
						label='Product Name'
						value={editProductName}
						onChange={setEditProductName}
					/>
					<Input
						label='Description'
						value={editDescription}
						onChange={setEditDescription}
					/>
					<Input
						label='Quantity'
						type='number'
						value={editQuantity}
						onChange={setEditQuantity}
					/>
					<Input
						label='Price'
						type='number'
						value={editPrice}
						onChange={setEditPrice}
					/>

					<Select
						label='SubCategory'
						value={editSubCategoryId}
						onChange={setEditSubCategoryId}
						options={subData?.data}
						labelKey='subCategoryName'
					/>
					<Select
						label='Brand'
						value={editBrandId}
						onChange={setEditBrandId}
						options={brandData?.data}
						labelKey='brandName'
					/>
					<Select
						label='Color'
						value={editColorId}
						onChange={setEditColorId}
						options={colorData?.data}
						labelKey='colorName'
					/>

					<div>
						<label className='block mb-1'>Discount</label>
						<select
							className='w-full px-4 py-2 border rounded-md'
							value={editDiscount}
							onChange={e => setEditDiscount(e.target.value)}
						>
							<option value=''>Select</option>
							<option value='true'>Yes</option>
							<option value='false'>No</option>
						</select>
					</div>
				</div>
			</Modal>

			<main className='flex-1 p-4 sm:p-6 lg:p-8'>
				<div className='flex justify-between items-center gap-4 mb-8'>
					<h1 className='text-3xl font-bold'>{t("Example.5")}</h1>
					<Link to={'/add'}>
						<button className='px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 transition'>
							<Plus size={20} /> {t("Example.6")}
						</button>
					</Link>
				</div>

				<div className='overflow-x-auto rounded-xl shadow-md border'>
					<table className='min-w-full bg-white text-sm text-left'>
						<thead className='bg-gray-100 text-gray-600'>
							<tr>
								<th className='py-3 px-6'>{t("Example.7")}</th>
								<th className='py-3 px-6'>{t("Example.8")}</th>
								<th className='py-3 px-6'>{t("Example.9")}</th>
								<th className='py-3 px-6'>{t("Example.10")}</th>
								<th className='py-3 px-6'>{t("Example.11")}</th>
							</tr>
						</thead>
						<tbody>
							{data?.data?.products.map(product => (
								<tr key={product.id} className='border-t hover:bg-gray-50'>
									<td className='py-4 px-6 flex items-center gap-3'>
										<img
											src={`https://store-api.softclub.tj/images/${product.image}`}
											className='w-10 h-10 rounded-full object-cover'
											alt='img'
										/>
										{product.productName}
									</td>
									<td className='py-4 px-6'>
										<span
											className={
												product.hasDiscount ? 'text-green-600' : 'text-red-600'
											}
										>
											{product.hasDiscount ? 'Yes' : 'No'}
										</span>
									</td>
									<td className='py-4 px-6'>{product.categoryName || '—'}</td>
									<td className='py-4 px-6'>${product.price}</td>
									<td className='py-4 px-6 flex gap-3'>
										<Tooltip title='Edit'>
											<Pencil
												className='text-blue-600 cursor-pointer'
												onClick={() => showModal(product)}
											/>
										</Tooltip>
										<Tooltip title='Delete'>
											<Trash
												className='text-red-600 cursor-pointer'
												onClick={() => remove(product.id)}
											/>
										</Tooltip>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</main>
		</div>
	)
}

const NavItem = ({ icon, label, to }) => (
	<div className='flex items-center gap-3 hover:text-blue-400 transition'>
		{icon}
		<Link to={to}>
			<p>{label}</p>
		</Link>
	</div>
)

const Input = ({ label, value, onChange, type = 'text' }) => (
	<div>
		<label className='block mb-1'>{label}</label>
		<input
			type={type}
			className='w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500'
			value={value}
			onChange={e => onChange(e.target.value)}
		/>
	</div>
)

const Select = ({
	label,
	value,
	onChange,
	options = [],
	labelKey = 'name',
}) => (
	<div>
		<label className='block mb-1'>{label}</label>
		<select
			className='w-full px-4 py-2 border border-gray-300 rounded-md'
			value={value}
			onChange={e => onChange(e.target.value)}
		>
			<option value=''>Select</option>
			{options?.map(item => (
				<option key={item.id} value={item.id}>
					{item[labelKey]}
				</option>
			))}
		</select>
	</div>
)

export default Products
