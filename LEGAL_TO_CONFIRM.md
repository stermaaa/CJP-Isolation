# Informations juridiques à valider

> Les pages légales du nouveau site seront des **projets** à faire valider par l'entreprise (et idéalement par son conseil ou son expert-comptable). Ce document liste ce qu'il faut confirmer. Aucune conformité juridique n'est garantie sans cette validation.

## 1. Identification de la société

| Information | Site actuel | Registre public (API recherche-entreprises, data.gouv) | À confirmer |
|---|---|---|---|
| Dénomination | CJP Isolation | CJP ISOLATION | ✅ cohérent |
| Forme juridique | SARL | Code 5499 (SARL) | ✅ cohérent |
| Capital social | 5 000 € | — | Toujours exact ? |
| RCS | Valenciennes B 830 046 397 | SIREN 830 046 397 | Greffe toujours Valenciennes ? |
| SIRET du siège | non affiché | 830 046 397 00022 | À afficher ? |
| N° TVA intracommunautaire | non affiché | — (calculable : FR + clé + SIREN) | À fournir (obligatoire pour une société assujettie) |
| **Siège social** | **14 Route de Saint-Saulve, 59860 Bruay-sur-l'Escaut** (mentions légales) | **350 rue Arthur Brunet, 59220 Denain** (siège depuis le 01/06/2021) | 🔴 **Les mentions légales actuelles semblent obsolètes.** Quelle adresse est le siège ? L'adresse de Bruay est-elle encore utilisée ? |
| Gérant | Eric GUIDEZ | GUIDEZ Eric, gérant | ✅ cohérent |
| Directeur de la publication | Eric Guidez | — | Confirmer |
| Téléphone | 03 27 37 74 49 | — | Confirmer |
| Email | cjp-isolation@orange.fr | — | Confirmer |
| Code NAF | — | 43.32A (menuiserie bois et PVC) | Pour information |

## 2. Hébergeur du nouveau site

Le site actuel est hébergé par Orange SA. Le nouveau site sera hébergé par **Vercel Inc.** (440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — adresse à revérifier sur vercel.com/legal au moment de la mise en ligne).

- Conséquence RGPD : transfert de données hors UE (encadré par le Data Privacy Framework UE–États-Unis et les clauses contractuelles types de Vercel). À mentionner dans la politique de confidentialité.
- Alternative possible si vous préférez un hébergement européen : région de fonctions Vercel en Europe (`cdg1` Paris) pour le traitement du formulaire. On le configurera par défaut.

## 3. Réalisation du site

| Question | Statut |
|---|---|
| Qui est mentionné comme concepteur du site ? (vous, une agence, aucune mention) | À décider |
| Crédits photos (photographe, banques d'images utilisées) | À compléter au fil du projet |

## 4. Mentions professionnelles

| Question | Pourquoi | Statut |
|---|---|---|
| Assurance décennale : assureur, coordonnées, couverture géographique | Obligatoire sur les devis et factures des entreprises du bâtiment ; recommandée sur le site | À fournir |
| Médiateur de la consommation (nom, site web) | **Obligatoire** pour un professionnel qui vend à des particuliers (art. L612-1 du Code de la consommation) | À fournir |
| Qualification RGE : organisme, n°, domaines, validité | Ne s'affiche qu'avec le certificat. Une fausse mention est une pratique commerciale trompeuse | À fournir |

## 5. Données personnelles (politique de confidentialité)

La politique actuelle est incomplète (la section « données personnelles » contient un texte de remplissage). Le nouveau projet couvrira les points ci-dessous ; merci de valider chaque ligne.

| Point | Proposition | À valider |
|---|---|---|
| Responsable de traitement | CJP Isolation SARL, représentée par son gérant | ☐ |
| Contact pour exercer ses droits | Email dédié (ex. cjp-isolation@orange.fr) + adresse postale du siège | ☐ |
| Délégué à la protection des données (DPO) | Non obligatoire pour une entreprise de cette taille ; aucun DPO désigné | ☐ |
| Données collectées (formulaire devis) | Nom, prénom, téléphone, email, code postal, description du projet, type de logement | ☐ |
| Finalités | Répondre à la demande de devis ; suivi commercial de la demande | ☐ |
| Base légale | Mesures précontractuelles prises à la demande de la personne (art. 6.1.b RGPD) | ☐ |
| Durée de conservation | Prospect sans suite : **3 ans** après le dernier contact (référentiel CNIL gestion commerciale). Client : durée de la relation contractuelle + obligations légales (10 ans pour les pièces comptables) | ☐ |
| Destinataires | Personnel de CJP Isolation ; sous-traitants techniques : Vercel (hébergement), Resend (envoi des emails), Orange (messagerie) | ☐ |
| Transferts hors UE | Vercel et Resend (États-Unis) — Data Privacy Framework / clauses contractuelles types | ☐ |
| Prospection commerciale | Aucune, sauf case à cocher explicite (non prévue par défaut) | ☐ |
| Droits | Accès, rectification, effacement, limitation, opposition, portabilité ; réclamation auprès de la CNIL | ☐ |
| Sécurité | HTTPS, accès restreint aux demandes, pas de stockage en base sur le site (transmission par email) | ☐ |

## 6. Cookies et traceurs

| Question | Recommandation | À valider |
|---|---|---|
| Google Analytics est-il utilisé et consulté ? | Le remplacer par une mesure d'audience **sans cookie** (Vercel Analytics ou Plausible), exemptée de consentement | ☐ |
| Carte Google Maps intégrée ? | Remplacer par une image + lien, pour éviter les cookies tiers | ☐ |
| Outils publicitaires prévus (Google Ads, Meta) ? | Si oui, le bandeau de consentement sera activé (accepter / refuser / personnaliser, même visibilité) | ☐ |

Si toutes les recommandations sont retenues, le site ne dépose **aucun cookie non essentiel** et n'a pas besoin de bandeau. Un lien « Gestion des cookies » restera présent dans le pied de page.

## 7. Contenus réglementés

| Sujet | Règle appliquée |
|---|---|
| Aides financières (MaPrimeRénov', CEE, éco-PTZ, TVA réduite) | Informations générales sourcées et datées, renvoi vers France Rénov' ; aucune promesse d'éligibilité ou de montant |
| Économies d'énergie | Aucun pourcentage garanti ; uniquement des ordres de grandeur sourcés (ADEME) présentés comme tels |
| DPE | Informations issues des textes officiels, avec date de mise à jour |
| Démarchage / pratiques commerciales | Pas de fausse urgence, pas de fausses promotions, pas d'avis non vérifiés |
