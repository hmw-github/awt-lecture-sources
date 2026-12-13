"use client";

// Slides: nextjs/first-nextjs-app.md ("Your First Next.js App")
// Slides, Step 1: display either a message or the list of friends.
// Slides, Step 5: display the age of friends that have a valid age.

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { deleteFriend } from '../services/friends-api';
import { Friend } from '../models/Friend';
import { ReactNode } from 'react';

import "./FriendList.css";

interface FriendListProps {
  friends: Friend[]; // List of friends to display
}

export default function FriendList({ friends }: FriendListProps) {
  const router = useRouter();

  const handleDelete = async (id: number) => {
    const res: string = await deleteFriend(id);
    const ok: boolean = JSON.parse(res);
    if (ok)
      router.refresh(); // re-render the server components, which reload the list
  };

  let list: ReactNode;
  if (friends.length > 0) {
    list = [...friends] // copy: don't sort the props array in place
    .sort((f1, f2) => f1.name.localeCompare(f2.name))
    .map((friend) => {
      // Slides, Step 5: define ageIfSet - show the age only if it is valid (age -1 means "not set")
      

      return (
        <li key={friend.id} className="friend">
          <span className="friend-name">{friend.name} {ageIfSet}</span>
          {/* Slides, Step 3: navigates to path "details/<id>/edit" */}
          <Link href={`/details/${friend.id}/edit`} className="button">edit</Link>
          <button onClick={() => handleDelete(friend.id)} className="button">
            delete
          </button>
        </li>
      )
    });
  } else {
    // Slides, Step 1: show a message when there are no friends yet
    
  }

  return (
    <ul className="friend-list">
      { list }
    </ul>
  );
}