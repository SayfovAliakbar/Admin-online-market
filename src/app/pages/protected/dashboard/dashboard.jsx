import React from 'react'
import { CalendarArrowUp, FolderClosed, House, Tag } from 'lucide-react'
import { Link } from 'react-router'
import Chart from 'react-apexcharts'
import mui from "../../../../shared/images/div.MuiBox-root.png"
import mui2 from "../../../../shared/images/div.MuiBox-root (1).png"
import icon from "../../../../shared/images/iconly-glass-discount.svg fill.png"
import { useTranslation } from 'react-i18next'

const Dashboard = () => {

	const {t, i18n} = useTranslation();
		function TranslateClick(lang) {
			i18n.changeLanguage(lang);
		}

	const ordersData = [
		{ month: 'Jan', orders: 5 },
		{ month: 'Feb', orders: 15 },
		{ month: 'Mar', orders: 10 },
		{ month: 'Apr', orders: 20 },
		{ month: 'May', orders: 35 },
		{ month: 'Jun', orders: 30 },
		{ month: 'Jul', orders: 35 },
		{ month: 'Aug', orders: 50 },
		{ month: 'Sep', orders: 42 },
		{ month: 'Oct', orders: 25 },
		{ month: 'Nov', orders: 25 },
		{ month: 'Dec', orders: 35 },
	]

	const chartOptions = {
		series: [
			{
				name: 'Orders',
				data: ordersData.map(item => item.orders),
			},
		],
		chart: {
			height: 350,
			type: 'line',
			zoom: {
				enabled: false,
			},
		},
		dataLabels: {
			enabled: false,
		},
		stroke: {
			curve: 'straight',
			width: 3,
			colors: ['#3b82f6'],
		},
		title: {
			text: 'Sales Revenue',
			align: 'left',
			style: {
				fontSize: '18px',
				fontWeight: 'bold',
				color: '#111827',
			},
		},
		grid: {
			row: {
				colors: ['#f3f3f3', 'transparent'],
				opacity: 0.5,
			},
		},
		xaxis: {
			categories: ordersData.map(item => item.month),
			labels: {
				style: {
					fontSize: '12px',
					colors: '#6b7280',
				},
			},
		},
		yaxis: {
			labels: {
				style: {
					colors: '#6b7280',
				},
			},
		},
		tooltip: {
			y: {
				formatter: function (value) {
					return value + ' orders'
				},
			},
		},
	}

	return (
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

			<div className='lg:w-[80%] m-auto'>
				<div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-6'>
					<div className='bg-[#FEF3F2] p-6 rounded-lg shadow w-[95%] flex justify-around items-center'>
						<img src={mui} alt="" />
						<div>
							<h3 className='font-medium text-gray-700'>{t("Example.12")}</h3>
						  <p className='text-[25px] font-bold mt-2'>$152k</p>
						</div>
					</div>

					<div className='bg-[#FFFAEB] p-6 rounded-lg shadow w-[95%] flex justify-around items-center'>
						<img src={icon} alt="" />
						<div>
							<h3 className='font-medium text-gray-700'>{t("Example.13")}</h3>
						  <p className='text-[25px] font-bold mt-2'>$99.7k</p>
						</div>
					</div>

					<div className='bg-[#F0FDF9] p-6 rounded-lg shadow w-[95%] flex justify-around items-center'>
						<img src={mui2} alt="" />
						<div>
							<h3 className='font-medium text-gray-700'>{t("Example.14")}</h3>
						  <p className='text-2xl font-bold mt-2'>$32.1k</p>
						</div>
					</div>
				</div>
				<div className='mt-[50px]'>
					<div className='bg-white p-6 rounded-lg shadow'>
						<Chart
							options={chartOptions}
							series={chartOptions.series}
							type='line'
							height={350}
						/>
					</div>
				</div>

				<div className='flex justify-between items-start flex-wrap lg:flex-nowrap'>
					<div className='w-full max-w-[600px] m-auto'>
					  <h1 className='text-2xl font-bold mb-6'>{t("Example.15")}</h1>
						<div className='overflow-auto'>
							<table className='lg:w-[600px] bg-white rounded-lg overflow-hidden'>
							<thead className='bg-gray-100'>
								<tr>
									<th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
										Name
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
										Date
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
										Amount
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
										Status
									</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-gray-200'>
								<tr>
									<td className='px-4 py-3 whitespace-nowrap'>Jagarnath S.</td>
									<td className='px-4 py-3 whitespace-nowrap'>24.05.2023</td>
									<td className='px-4 py-3 whitespace-nowrap'>$124.97</td>
									<td className='px-4 py-3 whitespace-nowrap'>
										<span className='px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800'>
											Paid
										</span>
									</td>
								</tr>
								<tr>
									<td className='px-4 py-3 whitespace-nowrap'>Anand G.</td>
									<td className='px-4 py-3 whitespace-nowrap'>23.05.2023</td>
									<td className='px-4 py-3 whitespace-nowrap'>$55.42</td>
									<td className='px-4 py-3 whitespace-nowrap'>
										<span className='px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800'>
											Pending
										</span>
									</td>
								</tr>
								<tr>
									<td className='px-4 py-3 whitespace-nowrap'>Kartik S.</td>
									<td className='px-4 py-3 whitespace-nowrap'>23.05.2023</td>
									<td className='px-4 py-3 whitespace-nowrap'>$89.90</td>
									<td className='px-4 py-3 whitespace-nowrap'>
										<span className='px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800'>
											Paid
										</span>
									</td>
								</tr>
								<tr>
									<td className='px-4 py-3 whitespace-nowrap'>Rakesh S.</td>
									<td className='px-4 py-3 whitespace-nowrap'>22.05.2023</td>
									<td className='px-4 py-3 whitespace-nowrap'>$144.94</td>
									<td className='px-4 py-3 whitespace-nowrap'>
										<span className='px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800'>
											Pending
										</span>
									</td>
								</tr>
								<tr>
									<td className='px-4 py-3 whitespace-nowrap'>Anup S.</td>
									<td className='px-4 py-3 whitespace-nowrap'>22.05.2023</td>
									<td className='px-4 py-3 whitespace-nowrap'>$70.52</td>
									<td className='px-4 py-3 whitespace-nowrap'>
										<span className='px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800'>
											Paid
										</span>
									</td>
								</tr>
								<tr>
									<td className='px-4 py-3 whitespace-nowrap'>Jimmy P.</td>
									<td className='px-4 py-3 whitespace-nowrap'>22.05.2023</td>
									<td className='px-4 py-3 whitespace-nowrap'>$70.52</td>
									<td className='px-4 py-3 whitespace-nowrap'>
										<span className='px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800'>
											Paid
										</span>
									</td>
								</tr>
							</tbody>
						</table>
						</div>
					</div>

					<div className='lg:w-[600px] m-auto'>
						<h1 className='text-2xl font-bold mb-6'>{t("Example.16")}</h1>
						<div className='overflow-auto'>
							<table className='lg:w-[600px] bg-white rounded-lg overflow-hidden'>
							<thead className='bg-gray-100'>
								<tr>
									<th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
										Name
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
										Price
									</th>
									<th className='px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider'>
										Units
									</th>
								</tr>
							</thead>
							<tbody className='divide-y divide-gray-200'>
								<tr>
									<td className='px-4 py-3 whitespace-nowrap'>
										Men Grey Hoodie
									</td>
									<td className='px-4 py-3 whitespace-nowrap'>$49.90</td>
									<td className='px-4 py-3 whitespace-nowrap'>204</td>
								</tr>
								<tr>
									<td className='px-4 py-3 whitespace-nowrap'>
										Women Striped T-Shirt
									</td>
									<td className='px-4 py-3 whitespace-nowrap'>$34.90</td>
									<td className='px-4 py-3 whitespace-nowrap'>155</td>
								</tr>
								<tr>
									<td className='px-4 py-3 whitespace-nowrap'>
										Women White T-Shirt
									</td>
									<td className='px-4 py-3 whitespace-nowrap'>$40.90</td>
									<td className='px-4 py-3 whitespace-nowrap'>120</td>
								</tr>
								<tr>
									<td className='px-4 py-3 whitespace-nowrap'>
										Men White T-Shirt
									</td>
									<td className='px-4 py-3 whitespace-nowrap'>$49.90</td>
									<td className='px-4 py-3 whitespace-nowrap'>204</td>
								</tr>
								<tr>
									<td className='px-4 py-3 whitespace-nowrap'>
										Women Red T-Shirt
									</td>
									<td className='px-4 py-3 whitespace-nowrap'>$34.90</td>
									<td className='px-4 py-3 whitespace-nowrap'>155</td>
								</tr>
							</tbody>
						</table>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Dashboard
