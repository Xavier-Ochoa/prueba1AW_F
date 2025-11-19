import { Link, Outlet, useLocation } from 'react-router'

const Dashboard = () => {
    const location = useLocation()
    const urlActual = location.pathname

    return (
        <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">

            {/* ====== SIDEBAR ====== */}
            <aside className="w-80 bg-gradient-to-b from-indigo-600 via-purple-600 to-indigo-800 shadow-2xl flex flex-col relative overflow-hidden">
                
                {/* Efecto decorativo de fondo */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-32 translate-x-32"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl translate-y-24 -translate-x-24"></div>

                {/* Branding */}
                <div className="px-6 py-8 text-center relative z-10">
                    <div className="inline-flex items-center justify-center w-24 h-24 bg-white/20 backdrop-blur-md rounded-3xl mb-4 shadow-xl border border-white/30">
                        <img
                            src="https://cdn-icons-png.flaticon.com/128/1688/1688400.png"
                            className="w-16 h-16"
                            alt="Logo"
                        />
                    </div>
                    <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">PoliExpo</h1>
                    <p className="text-indigo-200 text-sm font-light tracking-wide">Plataforma Académica · EPN</p>
                </div>

                {/* User info card */}
                <div className="mx-6 mb-6 p-5 bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 shadow-lg relative z-10">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <img
                                src="https://cdn-icons-png.flaticon.com/128/863/863823.png"
                                className="w-14 h-14 rounded-full border-3 border-white/60 shadow-md"
                                alt="Usuario"
                            />
                            <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 rounded-full border-2 border-indigo-700 shadow-sm"></span>
                        </div>
                        <div>
                            <p className="text-white font-bold text-base">Bienvenido</p>
                            <p className="text-indigo-200 text-sm">Usuario Activo</p>
                            <p className="text-indigo-300 text-xs mt-1">● En línea</p>
                        </div>
                    </div>
                </div>

                {/* Nav */}
                <nav className="flex-1 px-5 relative z-10">
                    <ul className="space-y-2">
                        <li>
                            <Link 
                                to="/dashboard"
                                className={`${urlActual === "/dashboard" 
                                    ? "bg-white text-indigo-700 shadow-xl scale-105" 
                                    : "text-white/90 hover:bg-white/10 hover:translate-x-2"}
                                    flex items-center gap-3 px-5 py-4 rounded-xl font-semibold transition-all duration-300`}
                            >
                                <span className="text-2xl">🏠</span>
                                <span>Dashboard</span>
                            </Link>
                        </li>

                        <li>
                            <Link 
                                to="/dashboard/profile"
                                className={`${urlActual === "/dashboard/profile"
                                    ? "bg-white text-indigo-700 shadow-xl scale-105" 
                                    : "text-white/90 hover:bg-white/10 hover:translate-x-2"}
                                    flex items-center gap-3 px-5 py-4 rounded-xl font-semibold transition-all duration-300`}
                            >
                                <span className="text-2xl">👤</span>
                                <span>Perfil</span>
                            </Link>
                        </li>

                        <li>
                            <Link 
                                to="/dashboard/list"
                                className={`${urlActual === "/dashboard/list"
                                    ? "bg-white text-indigo-700 shadow-xl scale-105" 
                                    : "text-white/90 hover:bg-white/10 hover:translate-x-2"}
                                    flex items-center gap-3 px-5 py-4 rounded-xl font-semibold transition-all duration-300`}
                            >
                                <span className="text-2xl">📋</span>
                                <span>Listar</span>
                            </Link>
                        </li>

                        <li>
                            <Link 
                                to="/dashboard/create"
                                className={`${urlActual === "/dashboard/create"
                                    ? "bg-white text-indigo-700 shadow-xl scale-105" 
                                    : "text-white/90 hover:bg-white/10 hover:translate-x-2"}
                                    flex items-center gap-3 px-5 py-4 rounded-xl font-semibold transition-all duration-300`}
                            >
                                <span className="text-2xl">➕</span>
                                <span>Crear</span>
                            </Link>
                        </li>

                        <li>
                            <Link 
                                to="/dashboard/chat"
                                className={`${urlActual === "/dashboard/chat"
                                    ? "bg-white text-indigo-700 shadow-xl scale-105" 
                                    : "text-white/90 hover:bg-white/10 hover:translate-x-2"}
                                    flex items-center gap-3 px-5 py-4 rounded-xl font-semibold transition-all duration-300`}
                            >
                                <span className="text-2xl">💬</span>
                                <span>Chat</span>
                            </Link>
                        </li>
                    </ul>
                </nav>

                {/* Footer sidebar */}
                <div className="py-5 text-center text-xs text-white/60 border-t border-white/10 relative z-10">
                    <p className="font-semibold">© 2024 PoliExpo</p>
                    <p className="mt-1">Escuela Politécnica Nacional</p>
                </div>

            </aside>

            {/* ====== CONTENIDO PRINCIPAL ====== */}
            <div className="flex-1 flex flex-col">

                {/* TOPBAR */}
                <header className="bg-white/70 backdrop-blur-xl border-b border-purple-100 px-8 py-5 shadow-sm sticky top-0 z-20">
                    <div className="flex items-center justify-between">
                        
                        {/* Usuario info */}
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl border border-purple-100">
                                <img
                                    src="https://cdn-icons-png.flaticon.com/128/863/863823.png"
                                    className="w-12 h-12 rounded-full border-2 border-indigo-300 shadow-sm"
                                    alt="Avatar"
                                />
                                <div>
                                    <p className="font-bold text-gray-800 text-base">Usuario Activo</p>
                                    <small className="text-gray-500 text-sm flex items-center gap-1">
                                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                                        Conectado
                                    </small>
                                </div>
                            </div>
                        </div>

                        {/* Botón salir */}
                        <Link 
                            to="/"
                            className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white px-6 py-3 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                        >
                            <span className="text-xl">🚪</span>
                            <span>Salir</span>
                        </Link>
                    </div>
                </header>

                {/* CONTENIDO */}
                <main className="flex-1 p-10 overflow-y-auto">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </main>

                {/* FOOTER */}
                <footer className="bg-gradient-to-r from-gray-900 via-indigo-900 to-purple-900 text-white py-6 shadow-2xl">
                    <div className="max-w-7xl mx-auto px-8">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <img
                                    src="https://cdn-icons-png.flaticon.com/128/1688/1688400.png"
                                    className="w-8 h-8"
                                    alt="Logo"
                                />
                                <div>
                                    <p className="font-bold text-lg">PoliExpo</p>
                                    <p className="text-xs text-indigo-300">Escuela Politécnica Nacional</p>
                                </div>
                            </div>
                            <p className="text-sm text-gray-300">
                                © 2024 Todos los derechos reservados
                            </p>
                            <div className="flex gap-6 text-sm">
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Privacidad</a>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Términos</a>
                                <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">Soporte</a>
                            </div>
                        </div>
                    </div>
                </footer>

            </div>
        </div>
    )
}

export default Dashboard