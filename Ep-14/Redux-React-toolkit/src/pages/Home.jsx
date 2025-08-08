import React, { useState } from 'react';
import {useDispatch} from "react-redux";
import { setPeople } from '../slices/Pepole';

const Home = () => {
  const dispatch = useDispatch(); 
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    email: '',
    number: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setPeople(formData));

  };

  return (
    <div className="p-4 max-w-md mx-auto">

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="border rounded w-full p-2"
            placeholder="Enter your name"
          />
        </div>
        <br />
        <div>
          <label className="block mb-1">Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className="border rounded w-full p-2"
            placeholder="Enter your age"
          />
        </div>
         <br />
        <div>
          <label className="block mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="border rounded w-full p-2"
            placeholder="Enter your email"
          />
        </div>
         <br />
        <div>
          <label className="block mb-1">Number</label>
          <input
            type="tel"
            name="number"
            value={formData.number}
            onChange={handleChange}
            className="border rounded w-full p-2"
            placeholder="Enter your number"
          />
        </div>
         <br />
        {/* Submit button inside the form */}
        <div>
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default Home;
