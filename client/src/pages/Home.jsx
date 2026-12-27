import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../utils/axios";
import { errMsg, fmtDate, price } from "../utils/helpers";

export default function Home() {
    const [events, setEvents] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("Events load ho rahe hain...");

    useEffect(() => {
        api.get("/events")
            .then(({ data }) => { setEvents(data); setStatus(""); })
            .catch((e) => setStatus(errMsg(e)));
    }, []);

    const list = events.filter((e) => `${e.title} ${e.category} ${e.location}`.toLowerCase().includes(search.toLowerCase()));

    return (
        <>
            <header className="bg-[#241b3a] px-4 pb-12 pt-6 text-center text-white">
                <h1 className="mb-6 text-4xl font-extrabold md:text-6xl">Apna agla event book karo</h1>
                <input className="input mx-auto max-w-xl text-black" placeholder="Title, category ya city search karo" value={search} onChange={(e) => setSearch(e.target.value)} />
            </header>
            <main className="wrap">
                {status || !list.length ? <p>{status || "Koi event nahi mila."}</p> : (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {list.map((e) => (
                            <Link key={e._id} to={`/events/${e._id}`} className="overflow-hidden rounded-xl border border-violet-100 bg-white hover:border-amber-400">
                                <img src={e.imageUrl} alt={e.title} className="h-40 w-full object-cover" />
                                <div className="p-4">
                                    <h2 className="text-lg font-semibold">{e.title}</h2>
                                    <p className="text-sm text-gray-500">{fmtDate(e.date)}, {e.location}</p>
                                </div>
                                <div className="row border-t-2 border-dashed border-violet-200 px-4 py-3">
                                    <span>{e.category}</span><b>{price(e.ticketPrice)}</b>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </main>
        </>
    );
}
