import React, { useContext, useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import '../index.css';
import { getDoctors } from '../Api';

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const navigate = useNavigate();

  const { doctors } = useContext(AppContext);

  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => (doc.specialty || doc.speciality) === speciality));
    } else {
      setFilterDoc(doctors);
    }
  };

  useEffect(() => {
    applyFilter();
  }, [doctors, speciality]);

  useEffect(() => {
    getDoctors()
      .then(data => console.log("BACKEND DOCTORS:", data))
      .catch(e => console.error(e));
  }, []);

  return (
    <div>
      <p className="text-gray-600">
        Browse through the doctors specialist.
      </p>  
      <div className="flex flex-col sm:flex-row items-start gap-5 mt-5">
        <button
          className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilter ? 'bg-primary text-white' : ''}`}
          onClick={() => setShowFilter(prev => !prev)}
        >
          Filters
        </button>

        {/* Filters */}
        <div className={`flex flex-col gap-4 text-sm text-gray-600 ${showFilter ? 'flex' : 'hidden sm:flex'}`}>
          <p onClick={() => navigate('/doctors/General Physician')} className={`cursor-pointer border p-2 rounded ${speciality === 'General Physician' ? 'bg-indigo-100 text-black' : ''}`}>General Physician</p>
          <p onClick={() => navigate('/doctors/Gynecologist')} className={`cursor-pointer border p-2 rounded ${speciality === 'Gynecologist' ? 'bg-indigo-100 text-black' : ''}`}>Gynecologist</p>
          <p onClick={() => navigate('/doctors/Dermatologist')} className={`cursor-pointer border p-2 rounded ${speciality === 'Dermatologist' ? 'bg-indigo-100 text-black' : ''}`}>Dermatologist</p>
          <p onClick={() => navigate('/doctors/Pediatrician')} className={`cursor-pointer border p-2 rounded ${speciality === 'Pediatrician' ? 'bg-indigo-100 text-black' : ''}`}>Pediatrician</p>
          <p onClick={() => navigate('/doctors/Neurologist')} className={`cursor-pointer border p-2 rounded ${speciality === 'Neurologist' ? 'bg-indigo-100 text-black' : ''}`}>Neurologist</p>
          <p onClick={() => navigate('/doctors/Gastroenterologist')} className={`cursor-pointer border p-2 rounded ${speciality === 'Gastroenterologist' ? 'bg-indigo-100 text-black' : ''}`}>Gastroenterologist</p>
        </div>

        {/* Doctors Grid */}
        <div className="w-full grid grid-cols-auto gap-4 gap-y-6"> 
          {filterDoc.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/appointment/${item.id}`)}
              className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
            >
              {/* Εδώ πλέον ΔΕΝ βάζουμε mapping με id, αλλά κατευθείαν το item.image */}
              <img
                className="bg-blue-50 w-full h-40 object-cover"
                src={`http://localhost:8080${item.image}`}
                alt={item.name}
                loading="lazy"
              />
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-center text-green-500">
                  <p className="w-2 h-2 bg-green-500 rounded-full"></p>
                  <p>Available</p>
                </div>
                <p className="text-gray-900 text-lg font-medium text-left">{item.name}</p>
                <p className="text-gray-600 text-sm text-left">{item.speciality || item.specialty}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Doctors;
