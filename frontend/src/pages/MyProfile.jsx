import React, { useState, useEffect } from 'react'
import { assets } from '../assets/assets'


const MyProfile = () => {
  const [userData, setUserData] = useState(null || {
    name: '',
    email: '',
    phone: '',
    address: { line1: '', line2: '' },
    gender: '',
    dob: '',
    image: null
  });

  const [isEdit, setIsEdit] = useState(true);
        const userId=localStorage.getItem("userId");
  const token=localStorage.getItem("token");
  if (!userData) return <div className='p-6'>Loading…</div>;


  // 🔹 Fetch user από backend
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("userId");

      if (!token || !userId) {
        console.error("No token or userId found in localStorage");
        return;
      }



    fetch(`http://localhost:8080/api/users/${userId}`, {
      method: "GET",
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    })
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      
        return res.json();
      })
      
      
      .then(data => {
        setUserData({
          name: data.name,
          email: data.email,
          phone: data.phone || "",
          address: {
            line1: data.addressLine1 || "",
            line2: data.addressLine2 || ""
          }
          , gender: data.gender || ""
          , dob: data.dob || ""
          , image: data.image || assets.userPlaceholder
        });
      })
      .catch(error => console.error('Error fetching user data:', error));
  }, []);

  // 🔹 Save changes (PUT)
 const handleSave = async () => {
  try {
    const res = await fetch(`http://localhost:8080/api/users/${userId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({
        ...userData,
        addressLine1: userData.address.line1,
        addressLine2: userData.address.line2
      })
    });

    if (!res.ok) throw new Error("Failed to update user");

    const updatedData = await res.json();
    setUserData({
      ...updatedData,
      address: {
        line1: updatedData.addressLine1 || "",
        line2: updatedData.addressLine2 || ""
      }
    });
    setIsEdit(false);
    alert("Profile updated successfully!");
  } catch (error) {
    console.error("Error updating user data:", error);
    alert("Failed to update profile. Please try again.");
  }
};

  return (
    <div className='text-left max-w-lg flex flex-col gap-2 text-sm'>
      <img className='w-36 rounded' src={userData.image} alt="" />

      {isEdit ? (
        <input
          className='bg-gray-50 text-3xl font-medium max-w-60 mt-4'
          placeholder='Name'
          type="text"
          value={userData.name}
          onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
        />
      ) : (
        <p className='text-3xl font-medium text-neutral-800 mt-4'>{userData.name}</p>
      )}

      <hr className='bg-zinc-400 h-[1px] border-none' />

      {/* CONTACT INFO */}
      <div>
        <p className='text-neutral-500 underline mt-3'>CONTACT INFORMATION</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          <p className='font-medium'>Email:</p>
          <p className='text-blue-500'>{userData.email}</p>

          <p className='font-medium'>Phone:</p>
          {isEdit ? (
            <input
              className='bg-gray-100 max-w-52'
              placeholder='Phone'
              type="text"
              value={userData.phone}
              onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
            />
          ) : (
            <p className='text-blue-400'>{userData.phone}</p>
          )}

          <p className='font-medium'>Address :</p>
          {isEdit ? (
            <p>
              <input
                className='bg-gray-50'
                onChange={(e) =>
                  setUserData(prev => ({
                    ...prev,
                    address: { ...prev.address, line1: e.target.value }
                  }))
                }
                type='text'
                value={userData.address.line1}
              />
              <br />
              <input
                className='bg-gray-50'
                onChange={(e) =>
                  setUserData(prev => ({
                    ...prev,
                    address: { ...prev.address, line2: e.target.value }
                  }))
                }
                type='text'
                value={userData.address.line2}
              />
            </p>
          ) : (
            <p className='text-gray-500'>
              {userData.address.line1}
              <br />
              {userData.address.line2}
            </p>
          )}
        </div>
      </div>

      {/* BASIC INFO */}
      <div>
        <p className='text-neutral-500 underline mt-3'>BASIC INFORMATION</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          <p className='font-medium'>Gender:</p>
          {isEdit ? (
            <select
              className='max-w-20 bg-gray-100'
              onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))}
              value={userData.gender}
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          ) : (
            <p className='text-gray-400'>{userData.gender}</p>
          )}

          <p className='font-medium'>Birthday:</p>
          {isEdit ? (
            <input
              className='max-w-28 bg-gray-100'
              type="date"
              value={userData.dob}
              onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))}
            />
          ) : (
            <p className='text-left'>{userData.dob}</p>
          )}
        </div>
      </div>

      {/* BUTTONS */}
      <div className='mt-10'>
        {isEdit ? (
          <button
            className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all'
            onClick={handleSave}
          >
            Save
          </button>
        ) : (
          <button
            className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all'
            onClick={() => setIsEdit(true)}
          >
            Edit
          </button>
        )}
      </div>
    </div>
  )
}

export default MyProfile
