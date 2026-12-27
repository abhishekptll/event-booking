import { Link } from "react-router-dom";

export default function PaymentFailed() {
    return (
        <div className="form text-center">
            <h1 className="h">Payment fail ho gaya</h1>
            <Link className="btn" to="/dashboard">Meri bookings dekho</Link>
        </div>
    );
}
