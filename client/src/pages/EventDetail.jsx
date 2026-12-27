import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/axios";
import { AuthContext } from "../context/AuthContext";
import { errMsg, fmtDate, price } from "../utils/helpers";

export default function EventDetail() {
    const { id } = useParams();
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [event, setEvent] = useState(null);
    const [otp, setOtp] = useState("");
    const [sent, setSent] = useState(false);
    const [busy, setBusy] = useState(false);
    const [msg, setMsg] = useState("");

    useEffect(() => {
        api.get(`/events/${id}`).then((r) => setEvent(r.data)).catch((e) => setMsg(errMsg(e)));
    }, [id]);

    const run = async (fn) => {
        setBusy(true); setMsg("");
        try { await fn(); } catch (e) { setMsg(errMsg(e)); }
        setBusy(false);
    };
    const sendOtp = () => {
        if (!user) return navigate("/login");
        run(async () => { await api.post("/bookings/send-otp"); setSent(true); setMsg("OTP email par bhej diya hai."); });
    };
    const book = () => run(async () => {
        await api.post("/bookings", { eventId: id, otp });
        navigate("/dashboard");
    });

    if (!event) return <p className="wrap">{msg || "Loading..."}</p>;
    const soldOut = event.availableSeats <= 0;

    return (
        <main className="wrap grid gap-6 md:grid-cols-2">
            <img src={event.imageUrl} alt={event.title} className="w-full rounded-xl" />
            <div className="box grid content-start gap-3">
                <h1 className="h">{event.title}</h1>
                <p>{event.description}</p>
                <p>{fmtDate(event.date)}, {event.location}</p>
                <p><b>{price(event.ticketPrice)}</b>, {event.availableSeats} seats baaki</p>
                {sent && <input className="input" placeholder="6 digit OTP" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value)} />}
                <button className="btn" disabled={busy || soldOut || (sent && otp.length !== 6)} onClick={sent ? book : sendOtp}>
                    {soldOut ? "Sold out" : sent ? "Booking confirm karo" : "Ticket book karo"}
                </button>
                {msg && <p role="status">{msg}</p>}
            </div>
        </main>
    );
}
