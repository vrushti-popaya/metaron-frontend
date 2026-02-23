import { redirect } from "next/navigation";
import Listing from "./listing/page";
export default function Home() {
  return (
    redirect("/listing")
  );
}
