import { useState, useEffect } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import PackageList from './components/PackageList'
import './App.css'

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    const [currentPage, setCurrentPage] = useState('login')

    useEffect(() => {
        const logged = localStorage.getItem('isLoggedIn')
        if (logged === 'true') {
            setIsLoggedIn(true)
        }
    }, [])

    function handleLogin(status) {
        setIsLoggedIn(status)
        localStorage.setItem('isLoggedIn', 'true')
    }

    function handleLogout() {
        setIsLoggedIn(false)
        localStorage.removeItem('isLoggedIn')
    }

    function switchPage(page) {
        setCurrentPage(page)
    }

    return (
        <div className="app">
            <header>
                <h1>Vehicle Service Center</h1>
                {isLoggedIn && (
                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
                )}
            </header>
            <main>
                {!isLoggedIn ? (
                    currentPage === 'login' ? (
                        <Login onLogin={handleLogin} switchPage={switchPage} />
                    ) : (
                        <Register switchPage={switchPage} />
                    )
                ) : (
                    <PackageList />
                )}
            </main>
        </div>
    )
}

export default App
