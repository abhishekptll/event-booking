import React, { useState } from "react";
import api from "../utils/axios";

export const AuthContext = React.createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));

    const save = (data) => {
        localStorage.setItem("user", JSON.stringify(data));
        localStorage.setItem("token", data.token);
        setUser(data);
        return data;
    };
    const login = async (email, password) => save((await api.post("/auth/login", { email, password })).data);
    const register = (name, email, password) => api.post("/auth/register", { name, email, password });
    const verifyOtp = async (email, otp) => save((await api.post("/auth/verify-otp", { email, otp })).data);
    const logout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        setUser(null);
    };

    return <AuthContext.Provider value={{ user, login, register, verifyOtp, logout }}>{children}</AuthContext.Provider>;
};
