import React from 'react'
import { Table, Button, Input, Dropdown, Menu } from 'antd'
import { SearchOutlined, DownOutlined } from '@ant-design/icons'
import { CalendarArrowUp, FolderClosed, House, Plus, Tag } from 'lucide-react'
import { Link } from 'react-router'

const Orders = () => {
	return (
		<div className='flex justify-between flex-col lg:flex-row min-h-screen'>
			<aside className='bg-[#1C2536] text-white p-6 lg:p-12 hidden lg:flex flex-col gap-6 w-full max-w-[250px]'>
				<div className='flex items-center gap-3'>
					<House size={24} />
					<Link to={'/dash'}>
						<p>Dashboard</p>
					</Link>
				</div>
				<div className='flex items-center gap-3'>
					<CalendarArrowUp />
					<Link to={'/orders'}>
						<p>Orders</p>
					</Link>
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
			</aside>

			<div className='p-6 bg-white rounded-xl shadow-md w-[100%]'>
				<div className='flex  justify-between items-center gap-4 mb-8'>
					<h1 className='text-[30px] lg:text-[40px] font-bold'>Orders</h1>
					<button className='px-4 py-2 bg-blue-600 text-white rounded-md text-base sm:text-lg flex items-center gap-2'>
						<Plus size={20} /> Add order
					</button>
				</div>

				<div className='overflow-x-auto'>
					<table className='w-full text-left'>
						<thead className='border-b'>
							<tr className='text-gray-500 uppercase text-xs'>
								<th className='py-4 px-2'>#</th>
								<th className='py-4 px-2'>Order</th>
								<th className='py-4 px-2'>Date</th>
								<th className='py-4 px-2'>Customer</th>
								<th className='py-4 px-2'>Payment status</th>
								<th className='py-4 px-2'>Order Status</th>
								<th className='py-4 px-2'>Total</th>
							</tr>
						</thead>
						<tbody>
							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' checked />
								</td>
								<td className='py-4 px-2'>#12512B</td>
								<td className='py-4 px-2'>May 5, 4:20 PM</td>
								<td className='py-4 px-2'>Tom Anderson</td>
								<td className='py-4 px-2'>
									<span className='bg-[#C4F8E2] text-[#06A561] px-[15px] py-[5px] rounded-[5px]'>
										Paid
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#F99600] text-white px-[15px] py-[5px] rounded-[5px]'>
										Ready
									</span>
								</td>
								<td className='py-4 px-2'>$49.90</td>
							</tr>

							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' checked />
								</td>
								<td className='py-4 px-2'>#12523C</td>
								<td className='py-4 px-2'>May 5, 4:15 PM</td>
								<td className='py-4 px-2'>Jayden Walker</td>
								<td className='py-4 px-2'>
									<span className='bg-[#C4F8E2] text-[#06A561] px-[15px] py-[5px] rounded-[5px]'>
										Paid
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#F99600] text-white px-[15px] py-[5px] rounded-[5px]'>
										Ready
									</span>
								</td>
								<td className='py-4 px-2'>$34.36</td>
							</tr>

							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' checked />
								</td>
								<td className='py-4 px-2'>#12523C</td>
								<td className='py-4 px-2'>May 5, 4:15 PM</td>
								<td className='py-4 px-2'>Jayden Walker</td>
								<td className='py-4 px-2'>
									<span className='bg-[#C4F8E2] text-[#06A561] px-[15px] py-[5px] rounded-[5px]'>
										Paid
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#F99600] text-white px-[15px] py-[5px] rounded-[5px]'>
										Ready
									</span>
								</td>
								<td className='py-4 px-2'>$34.36</td>
							</tr>

							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' checked />
								</td>
								<td className='py-4 px-2'>#12523C</td>
								<td className='py-4 px-2'>May 5, 4:15 PM</td>
								<td className='py-4 px-2'>Jayden Walker</td>
								<td className='py-4 px-2'>
									<span className='bg-[#C4F8E2] text-[#06A561] px-[15px] py-[5px] rounded-[5px]'>
										Paid
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#5A607F] text-white px-[15px] py-[5px] rounded-[5px]'>
										Shipped
									</span>
								</td>
								<td className='py-4 px-2'>$34.36</td>
							</tr>

							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' />
								</td>
								<td className='py-4 px-2'>#12523C</td>
								<td className='py-4 px-2'>May 5, 4:15 PM</td>
								<td className='py-4 px-2'>Jayden Walker</td>
								<td className='py-4 px-2'>
									<span className='bg-[#C4F8E2] text-[#06A561] px-[15px] py-[5px] rounded-[5px]'>
										Paid
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#5A607F] text-white px-[15px] py-[5px] rounded-[5px]'>
										Shipped
									</span>
								</td>
								<td className='py-4 px-2'>$34.36</td>
							</tr>

							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' />
								</td>
								<td className='py-4 px-2'>#12523C</td>
								<td className='py-4 px-2'>May 5, 4:15 PM</td>
								<td className='py-4 px-2'>Jayden Walker</td>
								<td className='py-4 px-2'>
									<span className='bg-[#C4F8E2] text-[#06A561] px-[15px] py-[5px] rounded-[5px]'>
										Paid
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#5A607F] text-white px-[15px] py-[5px] rounded-[5px]'>
										Shipped
									</span>
								</td>
								<td className='py-4 px-2'>$34.36</td>
							</tr>

							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' />
								</td>
								<td className='py-4 px-2'>#12523C</td>
								<td className='py-4 px-2'>May 5, 4:15 PM</td>
								<td className='py-4 px-2'>Jayden Walker</td>
								<td className='py-4 px-2'>
									<span className='bg-[#C4F8E2] text-[#06A561] px-[15px] py-[5px] rounded-[5px]'>
										Paid
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#F99600] text-white px-[15px] py-[5px] rounded-[5px]'>
										Ready
									</span>
								</td>
								<td className='py-4 px-2'>$34.36</td>
							</tr>

							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' />
								</td>
								<td className='py-4 px-2'>#12523C</td>
								<td className='py-4 px-2'>May 5, 4:15 PM</td>
								<td className='py-4 px-2'>Jayden Walker</td>
								<td className='py-4 px-2'>
									<span className='bg-[#C4F8E2] text-[#06A561] px-[15px] py-[5px] rounded-[5px]'>
										Paid
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#F99600] text-white px-[15px] py-[5px] rounded-[5px]'>
										Ready
									</span>
								</td>
								<td className='py-4 px-2'>$34.36</td>
							</tr>

							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' />
								</td>
								<td className='py-4 px-2'>#12523C</td>
								<td className='py-4 px-2'>May 5, 4:15 PM</td>
								<td className='py-4 px-2'>Jayden Walker</td>
								<td className='py-4 px-2'>
									<span className='bg-[#C4F8E2] text-[#06A561] px-[15px] py-[5px] rounded-[5px]'>
										Paid
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#F99600] text-white px-[15px] py-[5px] rounded-[5px]'>
										Ready
									</span>
								</td>
								<td className='py-4 px-2'>$34.36</td>
							</tr>

							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' />
								</td>
								<td className='py-4 px-2'>#12523C</td>
								<td className='py-4 px-2'>May 5, 4:15 PM</td>
								<td className='py-4 px-2'>Jayden Walker</td>
								<td className='py-4 px-2'>
									<span className='bg-[#E6E9F4] text-[#5A607F] px-[15px] py-[5px] rounded-[5px]'>
										Pending
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#F99600] text-white px-[15px] py-[5px] rounded-[5px]'>
										Ready
									</span>
								</td>
								<td className='py-4 px-2'>$34.36</td>
							</tr>

							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' />
								</td>
								<td className='py-4 px-2'>#12523C</td>
								<td className='py-4 px-2'>May 5, 4:15 PM</td>
								<td className='py-4 px-2'>Jayden Walker</td>
								<td className='py-4 px-2'>
									<span className='bg-[#E6E9F4] text-[#5A607F] px-[15px] py-[5px] rounded-[5px]'>
										Pending
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#F99600] text-white px-[15px] py-[5px] rounded-[5px]'>
										Ready
									</span>
								</td>
								<td className='py-4 px-2'>$34.36</td>
							</tr>

							<tr className='hover:bg-gray-100'>
								<td className='py-4 px-2'>
									<input type='checkbox' />
								</td>
								<td className='py-4 px-2'>#12523C</td>
								<td className='py-4 px-2'>May 5, 4:15 PM</td>
								<td className='py-4 px-2'>Jayden Walker</td>
								<td className='py-4 px-2'>
									<span className='bg-[#E6E9F4] text-[#5A607F] px-[15px] py-[5px] rounded-[5px]'>
										Pending
									</span>
								</td>
								<td className='py-4 px-2'>
									<span className='bg-[#1E5EFF] text-white px-[15px] py-[5px] rounded-[5px]'>
										Received
									</span>
								</td>
								<td className='py-4 px-2'>$34.36</td>
							</tr>
						</tbody>
					</table>
				</div>

				<div className='flex justify-between items-center mt-4 text-gray-500 text-sm'>
					<div className='flex gap-2'>
						<button className='px-2 py-1 border rounded'>1</button>
						<button className='px-2 py-1 border rounded bg-blue-500 text-white'>
							2
						</button>
						<button className='px-2 py-1 border rounded'>3</button>
						<span>...</span>
						<button className='px-2 py-1 border rounded'>24</button>
					</div>
					<div>274 Results</div>
				</div>
			</div>
		</div>
	)
}

export default Orders
