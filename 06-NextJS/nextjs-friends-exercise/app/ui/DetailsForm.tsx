'use client';

// Slides: nextjs/first-nextjs-app.md ("Your First Next.js App")
// Slides, Step 3: "Editing friend details" and Step 4: "Input validation for age field"

import { Friend } from "../models/Friend";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateFriend } from "../services/friends-api";

export default function DetailsForm({ friend }: { friend: Friend; }) {
  console.log('DetailsForm - friend = ' + JSON.stringify(friend));

  const [age, setAge] = useState(friend.age);
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleSave = async (event: any) => {
    event.preventDefault();

    // Slides, Step 3: call the server action to update the friend record
    // Slides, Step 4: evaluate result and display error message or goto "home" using router
    
  };

  const handleCancel = () => {
    // Slides, Step 3: use router to goto '/'
    
  };

  const changeAge = (value: string) => {
    // input values are always strings: convert to a number before storing
    setAge(Number(value));
  };

  if (age == -1) {
    setAge(0);
  }

  return (
    <form className="container">
      <h2>Edit Friend</h2>
      <div className="form-row">
        <label htmlFor="name" className="form-label">Name</label>
        <input
          type="text"
          id="name"
          value={friend.name}
          readOnly/>
      </div>
      <div  className="form-row">
        <label htmlFor="age" className="form-label">Age</label>
        <input type="number" id="age" required defaultValue={age}
          onChange={(e) => changeAge(e.target.value)}/>
      </div>
      {/* Slides, Step 4: the error message returned by updateFriend is shown here */}
      <div className="form-row error-message mb-30">
        {message ? 'Error: ' + message : ''}
      </div>
      <div className="form-row">
        <div className="hbox">
          <button type="button" className="button" onClick={handleCancel}>
            Cancel
          </button>
          <button type="submit" className="button"  onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </form>
  );
}