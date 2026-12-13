// Slides: nextjs/nextjs-example.md ("Next.js Example")
// Step 1, "3. Routing": loading.tsx shows a skeleton while the page loads its data (streaming).
// The route group "(overview)" limits this loading behaviour to the dashboard page.
import DashboardSkeleton from "../../ui/skeletons";

export default function Loading() {
  // simple version:
  //return <div>Loading...</div>;

  // more complex version: show dashboard skeleton
  return <DashboardSkeleton />;
}