import { useState } from "react"
import { MdVisibility, MdVisibilityOff } from "react-icons/md"
import { Link } from "react-router"

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="font-inter min-h-screen flex justify-center items-center relative">

            {/* Fondo institucional suave */}
            <div 
                className="absolute inset-0 bg-red-50 bg-cover bg-center bg-fixed z-0"
            ></div>

            {/* Formulario centrado */}
            <div className="relative z-20 w-full max-w-md mx-4">
                <div className="bg-white rounded-2xl shadow-xl p-8 border border-red-100">
                    
                    <h1 className="text-4xl font-extrabold text-center text-red-800">
                        Bienvenido
                    </h1>

                    <p className="text-gray-600 text-center my-3">
                        Por favor ingresa tus datos
                    </p>

                    {/* Formulario */}
                    <form>

                        {/* Campo Correo */}
                        <div className="mb-4">
                            <label className="block text-sm font-semibold mb-2 text-red-900">
                                Correo electrónico
                            </label>
                            <input
                                type="email"
                                placeholder="Ingresa tu correo"
                                className="w-full rounded-lg border border-red-300 focus:ring-2 
                                           focus:ring-red-700 focus:border-red-700 px-4 py-3 
                                           transition duration-200 text-gray-700"
                            />
                        </div>

                        {/* Campo Contraseña */}
                        <div className="mb-6">
                            <label className="block text-sm font-semibold mb-2 text-red-900">
                                Contraseña
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="************"
                                    className="w-full rounded-lg border border-red-300 px-4 py-3 pr-12 
                                               focus:ring-2 focus:ring-red-700 focus:border-red-700 
                                               transition duration-200 text-gray-700"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-3 flex items-center 
                                               text-gray-500 hover:text-red-700 transition duration-200"
                                >
                                    {showPassword ? <MdVisibilityOff size={20} /> : <MdVisibility size={20} />}
                                </button>
                            </div>
                        </div>

                        {/* Botón login */}
                        <Link 
                            to="/dashboard" 
                            className="block w-full py-3 text-center bg-red-800 text-white 
                                       rounded-xl hover:bg-red-700 duration-300 font-semibold 
                                       shadow-md hover:scale-[1.02]"
                        >
                            Iniciar sesión
                        </Link>

                    </form>

                    {/* Separador */}
                    <div className="mt-6 flex items-center text-gray-400">
                        <hr className="flex-1" />
                        <span className="px-3 text-sm">O</span>
                        <hr className="flex-1" />
                    </div>

                    {/* Botón Google institucional */}
                    <button 
                        className="w-full mt-5 flex items-center justify-center border 
                                   border-red-300 py-3 rounded-xl text-sm 
                                   hover:bg-red-100 transition duration-200 font-medium"
                    >
                        <img 
                            className="w-5 mr-2" 
                            src="https://cdn-icons-png.flaticon.com/512/281/281764.png" 
                            alt="Google" 
                        />
                        Iniciar sesión con Google
                    </button>

                    {/* Enlace olvidaste tu contraseña */}
                    <div className="mt-5 text-center border-t pt-4">
                        <Link 
                            to="/forgot/id" 
                            className="text-sm text-red-700 hover:text-red-900 transition duration-200 font-medium"
                        >
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </div>

                    {/* Enlaces inferior */}
                    <div className="mt-4 flex justify-between items-center text-sm">
                        <Link 
                            to="/" 
                            className="text-gray-700 hover:text-red-800 transition duration-200 font-medium"
                        >
                            Regresar
                        </Link>

                        <Link 
                            to="/register" 
                            className="py-2 px-5 bg-red-800 text-white rounded-xl 
                                       hover:bg-red-700 transition duration-200 shadow-md"
                        >
                            Registrarse
                        </Link>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Login;
