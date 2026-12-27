export const errMsg = (e) => e.response?.data?.error || e.response?.data?.message || "Server se connect nahi ho paya";
export const fmtDate = (d) => d ? new Date(d).toLocaleDateString("en-IN", { dateStyle: "medium" }) : "";
export const price = (p) => (p ? `₹${p}` : "Free");
