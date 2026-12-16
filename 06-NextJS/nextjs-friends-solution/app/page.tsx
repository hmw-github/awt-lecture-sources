// server component
import { getFriends } from './services/friends-api';
import Home from './ui/Home';

// Read data.json on every request. Without this, `next build` would
// prerender "/" once and always serve the list as it was at build time.
export const dynamic = 'force-dynamic';

export default async function Page() {
  const friendsJSON = await getFriends(); // call server action through HTTP POST
  const friends = JSON.parse(friendsJSON);

  return (
    <Home friends={friends}/>
  );
}
