// Server component (no directive): it only renders markup, so it needs no
// state, effects or event handlers. The friends are loaded by app/page.tsx.
import Link from "next/link";
import FriendList from "./FriendList";
import { Friend } from "../models/Friend";

import "./Home.css";

interface HomeProps {
  friends: Friend[];
}

export default function Home(props : HomeProps) {
  const friends = props.friends;
  
  return (
    <div className="container">
      <div className="vbox">
        <h1>My Friends</h1>
        <Link href="/add-friend" className="button plus-button mb-30">+</Link>
        {/* FriendList is a client component: it needs onClick for delete */}
        <FriendList friends={friends} />
      </div>
    </div>
  );
}
