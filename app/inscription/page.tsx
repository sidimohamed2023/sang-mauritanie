import { redirect } from "next/navigation";
import InscriptionForm from "@/components/InscriptionForm";
import { createClientServeur } from "@/lib/supabase-serveur";

/** Onglet « Donner » : réservé aux personnes connectées qui n'ont pas encore de fiche. */
export default async function InscriptionPage() {
  const supabase = await createClientServeur();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/connexion?next=/inscription");

  const { data: fiche } = await supabase.from("donneurs").select("id").eq("user_id", user.id).maybeSingle();
  if (fiche) redirect("/profil");

  return <InscriptionForm email={user.email ?? ""} userId={user.id} />;
}
