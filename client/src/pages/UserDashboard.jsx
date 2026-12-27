import { useState, useEffect } from "react";
import api from "../utils/axios";
import { errMsg, fmtDate, price } from "../utils/helpers";

export default function UserDashboard() {
    const [bookings, setBookings] = useState([]);
    const [msg, setMsg] = useState("");
    const load = () => api.get("/bookings/my").then((r) => setBookings(r.data)).catch((e) => setMsg(errMsg(e)));
    useEffect(() => { load(); }, []);

    const cancel = async (id) => {
        if (!window.confirm("Booking cancel karni hai?")) return;
        try { await api.delete(`/bookings/${id}`); load(); } catch (e) { setMsg(errMsg(e)); }
    };

    return (
        <main className="wrap grid gap-3">
            <h1 className="h">Meri bookings</h1>
            {msg && <p role="alert">{msg}</p>}
            {!bookings.length && <p>Abhi koi booking nahi hai.</p>}
            {bookings.map((b) => (
                <div key={b._id} className="box row">
                    <div>
                        <b>{b.eventId?.title || "Event hata diya gaya"}</b>
                        <p className="text-sm">{fmtDate(b.eventId?.date)}, {price(b.amount)}, {b.status}, {b.paymentStatus}</p>
                    </div>
                    <button className="btn" onClick={() => cancel(b._id)}>Cancel karo</button>
                </div>
            ))}
        </main>
    );
}
