import React from 'react'
import { CalendarArrowUp, FolderClosed, House, Tag } from 'lucide-react'
import { Link } from 'react-router'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useAddProductMutation, useGetBrandQuery, useGetColorQuery, useGetSubQuery } from '../../../services/userApi'

const Add = () => {
	const [name, setName] = useState('')
	const [code, setCode] = useState('')
	const [description, setDescription] = useState('')
	const [subcategory, setSubcategory] = useState('')
	const [brand, setBrand] = useState('')
	const [price, setPrice] = useState('')
	const [discount, setDiscount] = useState('')
	const [count, setCount] = useState('')
	const [size, setSize] = useState('')
	const [weight, setWeight] = useState('')
	const [color, setColor] = useState('')
	const [image, setImage] = useState(null)

	const [addProduct, { isLoading }] = useAddProductMutation()
	const navigate = useNavigate()

	const handleSave = async () => {
		if (!name || !code || !price || !count) {
			alert('Please fill all required fields')
			return
		}

		const formData = new FormData()
		formData.append('ProductName', name)
		formData.append('Code', code)
		formData.append('Description', description)

		formData.append('HasDiscount', discount === 'true')

		formData.append('Size', size)
		formData.append('Weight', weight)
		formData.append('DiscountPrice', discount === 'true' ? '100' : '0')
		formData.append('SubCategoryId', parseInt(subcategory))
		formData.append('BrandId', parseInt(brand))
		formData.append('ColorId', parseInt(color))
		formData.append('Price', parseFloat(price))
		formData.append('Quantity', parseInt(count))

		if (image) {
			formData.append('Images', image)
		}
		if (!image) {
			alert('Please upload at least one image')
			return
		}

		try {
			await addProduct(formData).unwrap()
			alert('Product added successfully')
			navigate('/products')
		} catch (err) {
			console.error(err)
			alert('Error adding product')
		}
	}

	let { data } = useGetSubQuery()	
  let { data: brandData } = useGetBrandQuery()
	let { data: colorData } = useGetColorQuery()	

	return (
		<div className='flex flex-col lg:flex-row min-h-screen bg-gray-100'>
			<aside className='bg-[#1C2536] text-white p-6 hidden lg:flex flex-col gap-6 w-full max-w-[250px]'>
				<Link
					to='/dash'
					className='flex items-center gap-3 hover:text-blue-400 transition'
				>
					<House size={22} />
					<p>Dashboard</p>
				</Link>

				<Link
					to='/orders'
					className='flex items-center gap-3 hover:text-blue-400 transition'
				>
					<CalendarArrowUp size={22} />
					<p>Orders</p>
				</Link>

				<Link
					to='/products'
					className='flex items-center gap-3 hover:text-blue-400 transition'
				>
					<Tag size={22} />
					<p>Products</p>
				</Link>

				<Link
					to='/other'
					className='flex items-center gap-3 hover:text-blue-400 transition'
				>
					<FolderClosed size={22} />
					<p>Other</p>
				</Link>
			</aside>

			<main className='w-full lg:w-[80%] p-8 mx-auto space-y-10 bg-gray-50'>
				<div className='flex flex-col md:flex-row justify-between items-start md:items-center gap-6'>
					<h3 className='text-3xl font-semibold text-gray-800 tracking-tight'>
						Products{' '}
						<span className='text-blue-600 font-normal'>/ Add new</span>
					</h3>
					<div className='flex items-center gap-4 w-full md:w-auto'>
						<button className='w-full md:w-auto border border-blue-600 text-blue-600 px-6 py-2.5 rounded-lg hover:bg-blue-50 transition font-medium active:scale-[.98] shadow-sm'>
							<Link to={'/products'}>Cancel</Link>
						</button>
						<button
							className='w-full md:w-auto bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 transition font-medium active:scale-[.98] shadow-md'
							onClick={handleSave}
						>
							Save
						</button>
					</div>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-8 rounded-2xl shadow-md border border-gray-100'>
					<div className='space-y-6'>
						<div>
							<label className='block text-sm font-medium text-gray-700 mb-2'>
								Product Name & Code
							</label>
							<div className='flex flex-col md:flex-row gap-4'>
								<input
									type='text'
									value={name}
									onChange={e => setName(e.target.value)}
									placeholder='Product name'
									className='flex-1 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition'
								/>
								<input
									type='text'
									value={code}
									onChange={e => setCode(e.target.value)}
									placeholder='Code'
									className='w-full md:w-1/3 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition'
								/>
							</div>
						</div>

						<div>
							<label className='block text-sm font-medium text-gray-700 mb-2'>
								Description
							</label>
							<textarea
								value={description}
								onChange={e => setDescription(e.target.value)}
								rows={4}
								placeholder='Write a short description...'
								className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none transition'
							/>
						</div>

						<div>
							<label className='block text-sm font-medium text-gray-700 mb-2'>
								Categories
							</label>
							<div className='flex flex-col md:flex-row gap-4'>
								<select
									className='w-full md:w-1/2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition'
									value={subcategory}
									onChange={e => setSubcategory(e.target.value)}
								>
									<option>SubCategory</option>
									{data?.data?.map((e) => {
										return (
											<option value={e.id}>{e.subCategoryName}</option>
										)
									})}
								</select>

								<select
									className='w-full md:w-1/2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition'
									value={brand}
									onChange={e => setBrand(e.target.value)}
								>
									<option>Brand</option>
									{brandData?.data?.map((e) => {										
										return (
											<option value={e.id}>{e.brandName}</option>
										)
									})}
								</select>
							</div>
						</div>

						<div>
							<label className='block text-sm font-medium text-gray-700 mb-2'>
								Price, Discount & Count
							</label>
							<div className='flex flex-col md:flex-row gap-4'>
								<input
									type='text'
									value={price}
									onChange={e => setPrice(e.target.value)}
									placeholder='Price'
									className='w-full md:w-1/3 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition'
								/>
								<select
									className='w-full md:w-1/3 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition'
									value={discount}
									onChange={e => setDiscount(e.target.value)}
								>
									<option value=''>Discount</option>
									<option value='true'>Yes</option>
									<option value='false'>No</option>
								</select>
								<input
									type='number'
									value={count}
									onChange={e => setCount(e.target.value)}
									placeholder='Count'
									className='w-full md:w-1/3 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition'
								/>
							</div>
						</div>

						<div>
							<label className='block text-sm font-medium text-gray-700 mb-2'>
								Size & Weight
							</label>
							<div className='flex flex-col md:flex-row gap-4'>
								<input
									type='text'
									value={size}
									onChange={e => setSize(e.target.value)}
									placeholder='Size (e.g. 10x20cm)'
									className='w-full md:w-1/2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition'
								/>
								<input
									type='text'
									value={weight}
									onChange={e => setWeight(e.target.value)}
									placeholder='Weight (e.g. 500g)'
									className='w-full md:w-1/2 px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition'
								/>
							</div>
						</div>
					</div>

					<div className='space-y-6'>
						<div>
							<label className='block text-sm font-medium text-gray-700 mb-2'>
								Color
							</label>
							<select
								className='w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition'
								value={color}
								onChange={e => setColor(e.target.value)}
							>
								<option>Select color</option>
								{colorData?.data?.map((e) => {
									return (
										<option value={e.id}>{e.colorName}</option>
									)
								})}
							</select>
						</div>

						<div>
							<label className='block text-sm font-medium text-gray-700 mb-2'>
								Product Images
							</label>
							<div className='border-2 border-dashed border-gray-300 rounded-xl p-6 bg-gray-50 text-center hover:border-blue-400 transition'>
								<div className='flex flex-col items-center gap-3'>
									<div className='bg-blue-100 p-2 rounded-full'>
										<svg
											className='w-6 h-6 text-blue-500'
											fill='none'
											stroke='currentColor'
											viewBox='0 0 24 24'
										>
											<path
												strokeLinecap='round'
												strokeLinejoin='round'
												strokeWidth='1.5'
												d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
											/>
										</svg>
									</div>
									<p className='text-sm text-gray-500'>
										Drag & drop or click to upload
									</p>
									<input
										id='file-upload'
										type='file'
										className='hidden'
										onChange={e => setImage(e.target.files[0])}
									/>
									<label
										htmlFor='file-upload'
										className='inline-block mt-2 px-5 py-2 bg-blue-50 text-blue-600 rounded-md text-sm font-medium cursor-pointer hover:bg-blue-100 transition'
									>
										Select Files
									</label>
								</div>
							</div>
							<p className='text-xs text-gray-400 mt-2'>
								Supported formats: JPG, PNG. Max size: 2MB
							</p>
						</div>
					</div>
				</div>
			</main>
		</div>
	)
}

export default Add
