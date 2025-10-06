import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { API_BASE } from '../Api';

const urlFor = (image) => (/^https?:\/\//i.test(image) ? image : `${API_BASE}${image}`);

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate();
  const [relDoc, setRelDocs] = useState([]);

  useEffect(() => {
    if (!doctors?.length) { setRelDocs([]); return; }

    const currentSpec = speciality ?? ''; // έρχεται ήδη normalized από Appointment
    const sameId = (a, b) => String(a ?? '') === String(b ?? '');

    const list = doctors
      .filter(d => (d.speciality ?? d.specialty) === currentSpec)
      .filter(d => !sameId(d.id ?? d._id, docId));

    setRelDocs(list);
  }, [speciality, doctors, docId]);

  if (!relDoc.length) {
    return (
      <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
        <h1 className="text-3xl font-medium">Related Doctors</h1>
        <p className="sm:w-1/3 text-center text-sm">No related doctors for this speciality.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
      <h1 className="text-3xl font-medium">Related Doctors</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Simply browse through our extensive list of trusted doctors.
      </p>

      <div className="w-full grid grid-cols-auto gap-4 pt-5 gap-y-6 px-3 sm:px-0">
        {relDoc.slice(0, 5).map((item) => {
          const key = item.id ?? item._id;
          return (
            <div
              key={key}
              onClick={() => { navigate(`/appointment/${key}`); scrollTo(0, 0); }}
              className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500"
            >
              <img className="bg-blue-50 w-full" src={urlFor('http://localhost:8080' + item.image)} alt={item.name} loading="lazy" />
              <div className="p-4">
                <div className="flex items-center gap-2 text-sm text-center text-green-500">
                  <p className="w-2 h-2 bg-green-500 rounded-full"></p>
                  <p>Available</p>
                </div>
                <p className="text-gray-900 text-lg font-medium text-left">{item.name}</p>
                <p className="text-gray-600 text-sm text-left">{item.speciality ?? item.specialty}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RelatedDoctors;
