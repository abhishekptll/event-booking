import { useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { errMsg } from "../utils/helpers";

export default function Login() {
    const { login, verifyOtp } = useContext(AuthContext);
    const navigate = useNavigate();
    const { state } = useLocation();
    const [form, setForm] = useState({ email: state?.email || "", password: "", otp: "" });
    const [needOtp, setNeedOtp] = useState(!!state?.email);
    const [msg, setMsg] = useState(state?.email ? "Email par aaya OTP daalo." : "");
    const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        try {
            const data = needOtp ? await verifyOtp(form.email, form.otp) : await login(form.email, form.password);
            navigate(data.role === "admin" ? "/admin" : "/dashboard");
        } catch (err) {
            const text = errMsg(err);
            if (/not var|not verif/i.test(text)) setNeedOtp(true);
            setMsg(text);
        }
    };

    return (
        <form className="form" onSubmit={submit}>
            <h1 className="h">{needOtp ? "Account verify karo" : "Login"}</h1>
            <input className="input" name="email" type="email" placeholder="Email" value={form.email} onChange={set} required />
            {needOtp
                ? <input className="input" name="otp" placeholder="OTP" value={form.otp} onChange={set} required />
                : <input className="input" name="password" type="password" placeholder="Password" value={form.password} onChange={set} required />}
            <button className="btn">{needOtp ? "Verify karo" : "Login"}</button>
            {msg && <p role="status">{msg}</p>}
        </form>
    );
}
