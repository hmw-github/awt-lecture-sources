// Slides: nextjs/first-nextjs-app.md ("Your First Next.js App")
// Route "/" - see slide "Basic Information": page-based routing, Home is the main component.
// Slides, Step 1: this page loads the friends on the server and passes them to Home.
import { getFriends } from './services/friends-api';
import Home from './ui/Home';

// Read data.json on every request. Without this, `next build` would
// prerender "/" once and always serve the list as it was at build time.
export const dynamic = 'force-dynamic';

export default async function Page() {
  const friendsJSON = await getFriends();
  const friends = JSON.parse(friendsJSON);

  return (
    <Home friends={friends}/>
  );
}
