"use client";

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
      
      const ageIfSet = friend.age >= 0 ? ` (${friend.age} years)` : '';
      

      return (
        <li key={friend.id} className="friend">
          <span className="friend-name">{friend.name} {ageIfSet}</span>
          <Link href={`/details/${friend.id}/edit`} className="button">edit</Link>
          <button onClick={() => handleDelete(friend.id)} className="button">
            delete
          </button>
        </li>
      )
    });
  } else {
    
    list = <p>No friends yet, add one!</p>;
    
  }

  return (
    <ul className="friend-list">
      { list }
    </ul>
  );
}