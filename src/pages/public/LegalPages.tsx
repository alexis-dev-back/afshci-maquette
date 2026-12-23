import { Link } from "react-router-dom";
import { InnerPage } from "@/pages/public/InnerPage";

export function PrivacyPage() {
  return (
    <InnerPage
      title="Politique de confidentialité"
      intro="Information de confidentialité — version de démonstration de la maquette AFSHCI."
    >
      <article className="space-y-7 rounded-2xl bg-white p-6 shadow-card sm:p-8">
        <section>
          <h2 className="text-lg font-bold text-[#341342]">Fonctionnement actuel</h2>
          <p className="mt-2 text-sm leading-7 text-ink-600">
            Cette version est une maquette sans service serveur de gestion des adhésions ou d’envoi de newsletter. Les demandes saisies dans le formulaire d’adhésion et les données de démonstration de l’administration sont conservées dans le stockage local du navigateur utilisé. Elles ne sont pas automatiquement transmises à l’association ni partagées entre appareils.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#341342]">Newsletter</h2>
          <p className="mt-2 text-sm leading-7 text-ink-600">
            Le formulaire de newsletter sert actuellement à tester l’interface : aucune adresse e-mail ni aucun numéro WhatsApp n’est envoyé à une liste de diffusion, et aucun message réel n’est expédié. L’activation d’un service réel d’e-mailing ou d’une API WhatsApp Business devra préciser le responsable du traitement, les finalités, la durée de conservation, le recueil du consentement, les modalités de désinscription et les coordonnées de contact.
          </p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-[#341342]">Avant la mise en production définitive</h2>
          <p className="mt-2 text-sm leading-7 text-ink-600">
            Les mentions relatives au responsable de traitement, aux droits des personnes, aux durées de conservation et aux coordonnées de réclamation doivent être complétées et validées par l’AFSHCI. Évitez de saisir des informations sensibles dans cette maquette.
          </p>
        </section>
      </article>
    </InnerPage>
  );
}

export function LegalNoticePage() {
  return (
    <InnerPage
      title="Mentions légales"
      intro="Informations d’édition à compléter et à valider par l’AFSHCI avant la mise en production définitive."
    >
      <article className="rounded-2xl bg-white p-6 shadow-card sm:p-8">
        <h2 className="text-lg font-bold text-[#341342]">Informations à confirmer</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-ink-600">
          <li>Dénomination juridique complète et forme de l’association.</li>
          <li>Adresse du siège social et numéro d’immatriculation, le cas échéant.</li>
          <li>Nom du directeur ou de la directrice de publication.</li>
          <li>Coordonnées officielles de contact et de réclamation.</li>
          <li>Informations de l’hébergeur et références de la version de production.</li>
        </ul>
        <p className="mt-5 text-sm leading-7 text-ink-600">Ces mentions ne sont pas renseignées ici afin de ne pas publier d’informations juridiques non vérifiées.</p>
      </article>
    </InnerPage>
  );
}

export function SiteMapPage() {
  const links = [
    ["Accueil", "/"],
    ["À propos", "/a-propos"],
    ["Nos membres", "/membres"],
    ["Nos activités", "/activites"],
    ["Actualités", "/actualites"],
    ["Partenaires", "/partenaires"],
    ["Ressources", "/ressources"],
    ["Adhérer", "/adherer"],
    ["Mentions légales", "/mentions-legales"],
    ["Politique de confidentialité", "/politique-confidentialite"],
    ["Plan du site", "/plan-du-site"],
  ];
  return (
    <InnerPage title="Plan du site" intro="Accédez rapidement aux rubriques publiques de l’AFSHCI.">
      <nav aria-label="Plan du site" className="grid gap-3 sm:grid-cols-2">
        {links.map(([label, to]) => (
          <Link key={to} to={to} className="rounded-xl bg-white p-4 font-semibold text-[#6B2189] shadow-card transition hover:-translate-y-0.5 hover:shadow-raised">
            {label}
          </Link>
        ))}
      </nav>
    </InnerPage>
  );
}
