import { Link } from 'react-router'

export const Forgot = () => {
    return (
        <div className="min-h-screen flex justify-center items-center relative font-inter">

            {/* Imagen de fondo con filtro oscuro institucional */}
            <div 
                className="absolute inset-0 bg-[url('/public/images/landscape_forgot.jpg')] bg-cover bg-center bg-fixed z-0 brightness-50"
            ></div>

            {/* Formulario */}
            <div className="relative z-20 w-full max-w-md mx-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">

                    <h1 className="text-3xl font-bold mb-2 text-center text-black">
                        Recupera tu contraseña
                    </h1>

                    <p className="text-gray-600 text-center mb-6 text-sm">
                        Ingresa tu correo electrónico y te enviaremos un enlace para restablecer tu contraseña.
                    </p>

                    {/* Formulario */}
                    <form>

                        <div className="mb-6">
                            <label className="block text-sm font-semibold mb-2 text-gray-700">
                                Correo electrónico
                            </label>
                            <input 
                                type="email" 
                                placeholder="Ingresa un correo válido" 
                                className="block w-full rounded-xl border border-gray-300 py-3 px-4 text-gray-700 
                                           focus:ring-2 focus:ring-red-600 focus:border-red-600 transition duration-200"
                            />
                        </div>

                        {/* Botón rojo institucional */}
                        <button 
                            type="button"
                            className="bg-red-600 text-white py-3 w-full rounded-xl 
                                       hover:bg-red-700 transition-all duration-300 font-semibold
                                       hover:scale-[1.02] shadow-md"
                        >
                            Enviar correo de recuperación
                        </button>
                    </form>

                    {/* Separador */}
                    <div className="border-t border-gray-200 my-6"></div>

                    {/* Enlace para iniciar sesión */}
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <p className="text-gray-600 text-sm">¿Ya tienes una cuenta?</p>
                        
                        <Link 
                            to="/login" 
                            className="py-2 px-6 bg-black text-white rounded-xl 
                                       hover:bg-red-700 transition duration-300 font-medium 
                                       text-center w-full sm:w-auto"
                        >
                            Iniciar sesión
                        </Link>
                    </div>

                    {/* Enlace para volver al inicio */}
                    <div className="mt-6 text-center">
                        <Link 
                            to="/" 
                            className="text-gray-600 hover:text-black text-sm transition duration-200"
                        >
                            ← Volver al inicio
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    )
}
