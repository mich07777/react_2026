import React, { useState } from 'react';
import {useDispatch} from "react-redux";
import { setActor } from '../slices/Actors';

const About = () => {
  const dispatch = useDispatch(); 
  const [name, setName] = useState('');

const handleSubmit = (e) => {
  e.preventDefault();
  if (name.trim() !== '') {
    dispatch(setActor({ name }));
    setName('');
  }
};


  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">About Page</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block mb-1">Enter your name:</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 w-full rounded"
            placeholder="Your name"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default About;
