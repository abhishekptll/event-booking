import { useState, useEffect } from "react";
import api from "../utils/axios";
import { errMsg } from "../utils/helpers";

const empty = { title: "", description: "", date: "", location: "", category: "", totalSeats: "", ticketPrice: "", imageUrl: "" };
const types = { date: "date", totalSeats: "number", ticketPrice: "number", imageUrl: "url" };

export default function AdminDashboard() {
    const [events, setEvents] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [form, setForm] = useState(empty);
    const [editId, setEditId] = useState(null);
    const [msg, setMsg] = useState("");

    const fail = (e) => setMsg(errMsg(e));
    const load = () => {
        api.get("/events").then((r) => setEvents(r.data)).catch(fail);
        api.get("/bookings").then((r) => setBookings(r.data)).catch(fail);
    };
    useEffect(load, []);

    const act = async (request) => {
        try { await request; setMsg("Ho gaya."); load(); return true; }
        catch (e) { fail(e); return false; }
    };
    const submit = async (e) => {
        e.preventDefault();
        if (await act(editId ? api.put(`/events/${editId}`, form) : api.post("/events", form))) {
            setForm(empty); setEditId(null);
        }
    };
    const edit = (ev) => {
        setEditId(ev._id);
        setForm(Object.fromEntries(Object.keys(empty).map((k) => [k, k === "date" ? ev.date?.slice(0, 10) : ev[k] ?? ""])));
    };

    return (
        <main className="wrap grid gap-4">
            <h1 className="h">{editId ? "Event edit karo" : "Naya event"}</h1>
            <form onSubmit={submit} className="box grid gap-3 sm:grid-cols-2">
                {Object.keys(empty).map((k) => (
                    <input key={k} className="input" type={types[k] || "text"} placeholder={k} aria-label={k} min={0} required
                        value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
                ))}
                <button className="btn">{editId ? "Save karo" : "Event banao"}</button>
            </form>
            {msg && <p role="status">{msg}</p>}
            <h2 className="h">Events</h2>
            {events.map((ev) => (
                <div key={ev._id} className="box row">
                    <span>{ev.title}</span>
                    <span className="flex gap-2">
                        <button className="btn" onClick={() => edit(ev)}>Edit</button>
                        <button className="btn" onClick={() => window.confirm("Delete karein?") && act(api.delete(`/events/${ev._id}`))}>Delete</button>
                    </span>
                </div>
            ))}
            <h2 className="h">Bookings</h2>
            {bookings.map((b) => (
                <div key={b._id} className="box row">
                    <span>{b.userId?.email}, {b.eventId?.title}, {b.status}</span>
                    {b.status === "pending" && (
                        <span className="flex gap-2">
                            {["paid", "non_paid"].map((p) => (
                                <button key={p} className="btn" onClick={() => act(api.put(`/bookings/${b._id}/confirm`, { paymentStatus: p }))}>Confirm ({p})</button>
                            ))}
                        </span>
                    )}
                </div>
            ))}
        </main>
    );
}
