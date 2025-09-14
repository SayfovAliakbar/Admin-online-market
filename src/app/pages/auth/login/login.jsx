import React from 'react'
import bigLogo from '../../../../shared/images/Group 1116606595 (3).png'
import { useLoginMutation } from '../authApi'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
	const [loginUser, { isLoading }] = useLoginMutation()
	const navigate = useNavigate()


	const onSubmit = async (data) => {
    try {
      const response = await loginUser(data).unwrap()
      const token = response.data

      if (!token) {
        console.log('Полный ответ сервера:', response)
        throw new Error('Сервер не вернул токен авторизации')
      }

      localStorage.setItem('token', token)
      alert('Успешный вход!')
      navigate('/products')
    } catch (error) {
      console.error('Ошибка входа:', error)
      const errorMessage =
        error?.data?.title ||
        error?.data?.message ||
        error?.data ||
        'Неверные данные'
      alert(`Ошибка входа: ${errorMessage}`)
    }
  }

	return (
		<div className='flex h-screen font-sans bg-gray-50'>
			<div className='w-1/2 bg-[#1C2536] hidden lg:flex items-center justify-center px-10'>
				<div className='text-center space-y-6'>
					<p className='text-white text-2xl font-semibold'>
						Welcome to <span className='text-blue-400'>Admin Panel</span>
					</p>
					<img src={bigLogo} alt='Logo' className='w-[280px] mx-auto' />
				</div>
			</div>

			<div className='w-full lg:w-[70%] flex flex-col justify-center items-center px-6'>
				<div className='w-full max-w-[400px] p-8 rounded-2xl bg-white shadow-xl space-y-6'>
					<h2 className='text-3xl font-bold text-gray-800 text-center'>
						Log in
					</h2>

					<form onSubmit={handleSubmit(onSubmit)}>
						<div className='space-y-4'>
							<div>
								<input
									{...register('userName', {
										required: 'Имя пользователя обязательно',
									})}
									placeholder='Имя пользователя'
									className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1C2536] transition duration-200'
								/>
							</div>

							<div>
								<input
									{...register('password', { required: 'Пароль обязателен' })}
									type='password'
									placeholder='Пароль'
									className='w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1C2536] transition duration-200'
								/>
							</div>
						</div>

						<div className='text-right my-[15px]'>
							<button className='text-sm text-[#1C2536] font-medium hover:underline'>
								Forgot password?
							</button>
						</div>

						<button type="submit" disabled={isLoading} className='w-full bg-[#1C2536] text-white py-3 rounded-xl hover:bg-[#2d3b50] transition duration-300 font-semibold'>Log in</button>

						<p className='text-center text-sm mt-[15px] text-gray-500'>
							Don’t have an account?{' '}
							<span className='text-[#1C2536] font-medium hover:underline cursor-pointer'onClick={() => alert('Как-то похуй')}>Sign up</span></p>
					</form>
				</div>
			</div>
		</div>
	)
}

export default Login
