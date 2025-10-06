import React, { useEffect, useState, useContext } from "react";
import { getAppointments } from "../Api";
import { AppContext } from "../context/AppContext";
import { deleteAppointment } from "../Api";

const BACKEND = "http://localhost:8080";

const MyAppointments = () => {
  const { doctors } = useContext(AppContext);            // για εικόνα/specialty κλπ
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const onCancel = async (id) => {
    if (!confirm("Είσαι σίγουρος/η;")) return;
    try {
      await deleteAppointment(id);
      setItems(prev => prev.filter(a => a.id !== id));
    } catch (e) {
      console.error(e);
      alert("Failed to cancel appointment:", e.message || e.toString());
    }
  };

  useEffect(() => {
    (async () => {
      try {
        const all = await getAppointments();
        console.log("🔹 getAppointments() returned:", all);
        // προσωρινό filter μέχρι να έχουμε login
        const storeUserId = JSON.parse(localStorage.getItem("user"))?.id;
        const mine = all.filter(a => String(a.userId) === String(storeUserId));
        console.log("🔹 Filtered to my appointments:", mine);
        const merged = mine.map(a => {
          const doc = doctors.find(d =>
            String(d.id ?? d._id) === String(a.doctorId) || d.name === a.doctorName
          );
          return {
            ...a,
            docName: a.doctorName ?? doc?.name ?? `#${a.doctorId}`,
            specialty: doc?.specialty ?? doc?.speciality ?? "",
            location: doc?.location ?? "",
            docImage: doc?.image || null,
          };
        });

        setItems(merged);
      } finally {
        setLoading(false);
      }
    })();
  }, [doctors]);

  if (loading) return <div className="p-6">Loading…</div>;
  if (items.length === 0) return <div className="text-gray-500 p-6">There are no appointments yet.</div>;

  return (
    <div>
      <p className="pb-3 mt-12 font-medium text-zinc-700 border-b text-left">
        My Appointments
      </p>

      <div>
        {items.map((item) => {
          const imgSrc = item.docImage
            ? (item.docImage.startsWith("http") ? item.docImage : BACKEND + item.docImage)
            : "/placeholder.png";

        return (
          <div
            key={item.id }
            className="grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-2 border-b"
          >
            <img className="w-32 bg-indigo-50" src={imgSrc} alt="" />

            <div className="flex-1 text-sm">
              <p className="text-neutral-800 font-semibold">{item.docName}</p>
              {item.specialty && <p className="text-neutral-600">{item.specialty}</p>}
              <p className="text-xs">
                Date &amp; Time: <span className="font-medium">{item.date}</span> |{" "}
                <span className="font-medium">{item.apptTime}</span>
              </p>
            </div>

            <div className="flex gap-2 items-start sm:ml-auto">
              <button className="text-sm text-stone-500 px-4 py-1 border hover:bg-primary hover:text-white transition">
                Pay Online
              </button>
              <button onClick={() => onCancel(item.id)} className="text-sm text-stone-500 px-4 py-1 border hover:bg-red-500 hover:text-white transition">
                Cancel Appointment
              </button>
            </div>
          </div>
        );})}
      </div>
    </div>
  );
};

export default MyAppointments;
