// Slides: nextjs/first-nextjs-app.md ("Your First Next.js App")
// Slide "Basic Information" and Step 3: route "details/[id]/edit", component EditDetails
// loads the current friend on the server and renders the client component DetailsForm.
import DetailsForm from "@/app/ui/DetailsForm";
import { getFriend } from "@/app/services/friends-api";

export default async function EditDetails(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  console.log('invoice id = ' + params.id);
  const id = params.id;
  const friend = JSON.parse(await getFriend(Number(id)));
  console.log('friend = ' + JSON.stringify(friend));

  return (
    <DetailsForm friend={friend} />
  );
};