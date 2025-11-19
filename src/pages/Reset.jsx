import logoDog from '../assets/dog-hand.webp'
import { useState, useEffect } from 'react'
import {useFetch} from '../hooks/useFetch';
import { ToastContainer } from 'react-toastify'
import { useNavigate, useParams } from 'react-router'
import { useForm } from 'react-hook-form'

const Reset = () => {

    const navigate = useNavigate()
    const { token } = useParams()
    const fetchDataBackend = useFetch()
    const [tokenback, setTokenBack] = useState(false)
    const { register, handleSubmit, formState: { errors } } = useForm()

    const changePassword = async (dataForm) => {
        const url = `${import.meta.env.VITE_BACKEND_URL}/nuevopassword/${token}`
        await fetchDataBackend(url, dataForm,'POST')
        setTimeout(() => {
            if (dataForm.password === dataForm.confirmpassword) {
                navigate('/login')
            }
        }, 2000)
    }

    useEffect(() => {
        const verifyToken = async () => {
            const url = `${import.meta.env.VITE_BACKEND_URL}/recuperarpassword/${token}`
            await fetchDataBackend(url,'GET')
            setTokenBack(true)
        }
        verifyToken()
    }, [])

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-red-50 px-6">

            <ToastContainer />

            <h1 className="text-3xl md:text-4xl font-extrabold mb-2 text-center text-red-800">
                Bienvenido nuevamente
            </h1>

            <small className="text-gray-700 block my-4 text-sm font-inter">
                Por favor, ingresa los siguientes datos
            </small>

            <img
                className="object-cover h-64 w-64 rounded-full border-4 border-red-800 shadow-lg"
                src={logoDog}
                alt="image description"
            />

            {tokenback && (
                <form className="w-80 mt-8" onSubmit={handleSubmit(changePassword)}>

                    <div className="mb-1">
                        {/* Nueva contraseña */}
                        <label className="mb-2 block text-sm font-semibold text-red-900">
                            Nueva contraseña
                        </label>

                        <input 
                            type="password" 
                            placeholder="Ingresa tu nueva contraseña"
                            className="block w-full rounded-md border border-red-200 py-2 px-2 text-gray-700 focus:outline-red-800"
                            {...register("password", { required: "La contraseña es obligatoria" })}
                        />
                        {errors.password && (
                            <p className="text-red-800 text-sm mt-1">{errors.password.message}</p>
                        )}

                        {/* Confirmar contraseña */}
                        <label className="mb-2 block text-sm font-semibold mt-4 text-red-900">
                            Confirmar contraseña
                        </label>

                        <input 
                            type="password" 
                            placeholder="Repite tu contraseña"
                            className="block w-full rounded-md border border-red-200 py-2 px-2 text-gray-700 focus:outline-red-800"
                            {...register("confirmpassword", { required: "La contraseña es obligatoria" })}
                        />
                        {errors.confirmpassword && (
                            <p className="text-red-800 text-sm mt-1">{errors.confirmpassword.message}</p>
                        )}
                    </div>

                    <div className="mb-3">
                        <button 
                            className="bg-red-800 text-white py-2 w-full rounded-xl mt-5 
                                       hover:bg-red-700 hover:scale-105 duration-300 shadow-md"
                        >
                            Enviar
                        </button>
                    </div>

                </form>
            )}
        </div>
    )
}

export default Reset
