import { redirect } from "next/navigation";
import ProfilDonneur, { type FicheDonneur } from "@/components/ProfilDonneur";
import { createClientServeur } from "@/lib/supabase-serveur";

/** Profil du donneur connecté. */
export default async function ProfilPage() {
  const supabase = await createClientServeur();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/connexion?next=/profil");

  const { data: fiche } = await supabase
    .from("donneurs")
    .select("id, nom, telephone, groupe_sanguin, ville, disponible")
    .eq("user_id", user.id)
    .maybeSingle<FicheDonneur>();

  if (!fiche) redirect("/inscription");

  return <ProfilDonneur fiche={fiche} />;
}
