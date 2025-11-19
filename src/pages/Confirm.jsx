import logoDog from '../assets/dog-hand.webp'
import {Link} from 'react-router'

export const Confirm = () => {
    return (
        
        <div className="flex flex-col items-center justify-center h-screen bg-red-50 px-6">

            <img 
                className="object-cover h-72 w-72 rounded-full border-4 border-red-800 shadow-lg" 
                src={logoDog} 
                alt="image description"
            />

            <div className="flex flex-col items-center justify-center mt-10">
                
                <p className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-red-800">
                    ¡Muchas Gracias!
                </p>

                <p className="md:text-lg lg:text-xl text-gray-700 mt-4 font-inter">
                    Tu registro fue exitoso. Ya puedes iniciar sesión.
                </p>

                <Link 
                    to="/login" 
                    className="p-3 mt-8 w-48 text-center bg-red-800 text-white rounded-xl 
                               hover:bg-red-700 hover:scale-105 duration-300 shadow-md"
                >
                    Iniciar Sesión
                </Link>

            </div>

        </div>
    )
}
