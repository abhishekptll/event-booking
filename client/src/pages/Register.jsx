import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { errMsg } from "../utils/helpers";

export default function Register() {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [msg, setMsg] = useState("");
    const [busy, setBusy] = useState(false);

    const submit = async (e) => {
        e.preventDefault();
        const { name, email, password } = Object.fromEntries(new FormData(e.target));
        setBusy(true);
        try {
            await register(name, email, password);
            navigate("/login", { state: { email } });
        } catch (err) { setMsg(errMsg(err)); setBusy(false); }
    };

    return (
        <form className="form" onSubmit={submit}>
            <h1 className="h">Sign up</h1>
            <input className="input" name="name" placeholder="Naam" required />
            <input className="input" name="email" type="email" placeholder="Email" required />
            <input className="input" name="password" type="password" placeholder="Password" minLength={6} required />
            <button className="btn" disabled={busy}>Account banao</button>
            {msg && <p role="alert">{msg}</p>}
        </form>
    );
}
