import { createContext, use, useEffect } from 'react';
import { useState } from 'react';
import { useContext } from 'react';

const AuthContext = createContext({
    isAuthenticated: false,
    login: () => {},
    logout: () => {},
});


const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
        setUser({ token });
    }
    }, []);

    const login = (token) => {
    localStorage.setItem('token', token)
    setUser({ token })
    };

    const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    };

    return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, login, logout }}>
        {children}
    </AuthContext.Provider>
    );
};

const useAuth = () => {
    return useContext(AuthContext);
}

export { AuthContext, AuthProvider, useAuth };