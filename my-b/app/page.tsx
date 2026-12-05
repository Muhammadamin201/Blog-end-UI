import { Suspense } from "react";
import Posts from "../components/Posts";

export default async function Home() {
  return (
    <Suspense fallback={<p>Maqolalar yuklanmoqda...</p>}>
      <Posts />
    </Suspense>
  );
}
