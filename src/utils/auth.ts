import { jwtDecode } from 'jwt-decode';
import { removeCookie } from './cookie';

export const isTokenValid = (token: string) => {
    if (!token) return false;
    try {
        const decodedToken: any = jwtDecode(token);
        const currentTime = Math.floor(Date.now() / 1000);

        if (decodedToken.exp && decodedToken.exp < currentTime) return false;
        return true;
    } catch {
        return false;
    }
};

export const checkUserAuth = (cookies: any) => {
    const token = cookies.get('token')?.value;
    return isTokenValid(token);
};

export const logoutUser = () => {
    const cookies = ['token'];
    cookies.forEach(cookie => removeCookie(cookie));

    if (typeof window !== 'undefined') {
        localStorage.clear();
        sessionStorage.clear();
        window.location.href = '/login';
    }
};
