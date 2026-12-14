import { permanentRedirect } from "next/navigation";

// "Squad Duo" was renamed to The Crunch Box. Old links land on the new page.
export default function SquadDuoPage() {
  permanentRedirect("/products/crunch-box");
}
