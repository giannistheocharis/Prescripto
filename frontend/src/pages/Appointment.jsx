import React, { useEffect, useState, useContext } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import '../index.css'
import RelatedDoctors from '../components/RelatedDoctors';
import { API_BASE, bookAppointment } from '../Api';


const Appointment = () => {
  const { docId } = useParams();
  const { doctors, currencySymbol } = useContext(AppContext);
  const dayOfWeek = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState('');
  const [booked, setBooked] = useState({});

  const fmtDate = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  };

  const toHM = (s) => {
    if (!s) return s;
    if (s instanceof Date) {
      return s.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    }
    const m = String(s).match(/(\d{1,2}):(\d{2})/);
    if (!m) return String(s);
    let [_, hh, mm] = m;
    let h = parseInt(hh, 10);
    const hasPM = /μ\.μ\.|PM/i.test(s);
    const hasAM = /π\.μ\.|AM/i.test(s);
    if (hasPM && h < 12) h += 12;
    if (hasAM && h === 12) h = 0;
    return `${String(h).padStart(2, '0')}:${mm}`;
  };

  const normalizeBooked = (obj) =>
    Object.fromEntries(
      Object.entries(obj || {}).map(([d, arr]) => [d, (arr || []).map(toHM)])
    );

  const fetchDocInfo = () => {
    const d = doctors.find(doc => String(doc.id ?? doc._id) === String(docId));
    setDocInfo(d || null);
  };

  const getAvailableSlots = async () => {
    setDocSlots([]);
    let today = new Date();

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date();
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDay() === currentDate.getDay()) {
        currentDate.setHours(today.getHours() > 10 ? currentDate.getHours() + 1 : 10);
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      let timeSlots = [];
      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
        timeSlots.push({
          datetime: new Date(currentDate),
          time: formattedTime
        });
        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }
      setDocSlots(prev => [...prev, timeSlots]);
    }
  };

  const handleBook = async () => {
    if (!docInfo) return;
    const daySlots = docSlots[slotIndex] || [];
    if (!slotTime || daySlots.length === 0) {
      alert('Διάλεξε ημέρα και ώρα πρώτα 🙂');
      return;
    }
    const dateObj = daySlots[0].datetime;

    if (!docInfo?.id) {
      alert('Δεν μπορώ να κλείσω ραντεβού: λείπει το doctorId.');
      return;
    }

    const payload = {
      doctorId: Number(docInfo.id),
      doctorName: docInfo.name,
      patientName: 'Guest',
      date: fmtDate(dateObj),
      apptTime: slotTime
    };

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please log in to book an appointment.');
        return;
      }
      console.log('Booking payload:', payload, 'with token:', token);
      const res = await bookAppointment(payload, token);
      alert(`✅ You booked an appointment! Code: #${res.id}`);
    } catch (err) {
      console.error(err);
      alert('❌ The booking failed. Please choose another slot.');
    }
  };

  const isBooked = (dateObj, timeStr) => {
    const key = fmtDate(dateObj);
    const arr = booked[key] || [];
    return arr.includes(toHM(timeStr));
  };

  useEffect(() => {
    fetchDocInfo();
  }, [doctors, docId]);

  useEffect(() => {
    if (docInfo) getAvailableSlots();
  }, [docInfo]);

  useEffect(() => {
    if (!docId || !docSlots.length) return;
    const start = docSlots?.[0]?.[0]?.datetime;
    const end = docSlots?.[docSlots.length - 1]?.[0]?.datetime;
    if (!start || !end) return;

    const startStr = fmtDate(start);
    const endStr = fmtDate(end);

    (async () => {
      try {
        const r = await fetch(`${API_BASE}/appointments/doctor/${docId}?start=${startStr}&end=${endStr}`);
        if (!r.ok) throw new Error('Failed to load booked slots');
        const data = await r.json();
        setBooked(normalizeBooked(data) || {});
      } catch (e) {
        console.error('booked slots fetch error:', e);
        setBooked({});
      }
    })();
  }, [docId, docSlots]);

  if (!docInfo) return <div>Loading doctor info...</div>;

  const fee = docInfo?.fee ?? docInfo?.fees ?? '';

  return (
    <div>
      <div className='flex flex-col sm:flex-row gap-4'>
        <div>
          <img
            className='bg-primary w-full sm:max-w-72 rounded-lg'
            src={`http://localhost:8080${docInfo.image}`}
            alt={docInfo?.name}
          />
        </div>
        <div className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0'>
          <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
            {docInfo.name}
            <img className='w-4' src={assets.verified_icon} alt="" />
          </p>
          <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
            <p>{docInfo.degree} - {docInfo.specialty || docInfo.speciality} </p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>{docInfo.experience}</button>
          </div>
          <div>
            <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>
              About <img src={assets.info_icon} alt='' />
            </p>
            <p className=' text-sm text-gray-500 max-w-[700px] mt-1'>{docInfo.about}</p>
          </div>
          <p className='font-medium text-gray-600 mt-4'>
            Appointment Fee : <span className='text-gray-600'>{currencySymbol}{fee}</span>
          </p>
        </div>
      </div>

      {/* Booking Slots */}
      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
        <p>Booking Slots</p>
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
          {docSlots.map((item, index) => (
            <div
              key={index}
              onClick={() => setSlotIndex(index)}
              className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index ? 'bg-primary text-white' : 'border border-gray-200'}`}
            >
              <p>{item[0] && dayOfWeek[item[0].datetime.getDay()]}</p>
              <p>{item[0] && item[0].datetime.getDate()}</p>
            </div>
          ))}
        </div>
        <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
          {docSlots[slotIndex]?.map((item, index) => {
            const taken = isBooked(item.datetime, item.time);
            const isSelected = item.time === slotTime;
            return (
              <p
                key={index}
                title={taken ? 'This slot is already booked' : 'Available'}
                onClick={() => { if (!taken) setSlotTime(item.time) }}
                className={[
                  'text-sm font-light flex-shrink-0 px-5 py-2 rounded-full',
                  isSelected ? 'bg-primary text-white' : taken ? 'opacity-50 cursor-not-allowed pointer-events-none' : 'text-gray-400 border border-gray-300'
                ].join(' ')}
              >
                {item.time.toLowerCase()}
              </p>
            );
          })}
        </div>
        <button
          onClick={handleBook}
          className='bg-primary text-white text-sm font-light px-14 py-3 rounded-full my-6'
        >
          Book an Appointment
        </button>
      </div>

      {/* Related Doctors */}
      <RelatedDoctors
        docId={docId}
        speciality={docInfo.speciality ?? docInfo.specialty ?? ''}
      />
    </div>
  );
}

export default Appointment;
