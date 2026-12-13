// Slides: nextjs/first-nextjs-app.md ("Your First Next.js App")
// Slide "Basic Information": Home is the main component and uses FriendList.
// Server component (no directive): it only renders markup, so it needs no
// state, effects or event handlers. The friends are loaded by app/page.tsx.
import Link from "next/link";
import FriendList from "./FriendList";
import { Friend } from "../models/Friend";

import "./Home.css";

interface HomeProps {
  friends: Friend[];
}

export default function Home({ friends }: HomeProps) {
  return (
    <div className="container">
      <div className="vbox">
        <h1>My Friends</h1>
        {/* Slides, Step 2: the "+" button navigates to path "add-friend" */}
        <Link href="/add-friend" className="button plus-button mb-30">+</Link>
        {/* FriendList is a client component: it needs onClick for delete */}
        <FriendList friends={friends} />
      </div>
    </div>
  );
}
