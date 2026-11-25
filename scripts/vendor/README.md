# Dépendances de recette (non incluses dans le bundle)

## axe-core 4.10.3 — `axe.min.js`

- **Usage** : audit d'accessibilité automatisé des pages construites, exécuté par
  `scripts/audit-a11y.mjs` (injecté dans la page via `addScriptTag`, puis
  `axe.run` avec les règles WCAG 2.0/2.1/2.2 niveaux A et AA).
- **Source** : `https://cdn.jsdelivr.net/npm/axe-core@4.10.3/axe.min.js`
- **Licence** : Mozilla Public License 2.0 (MPL-2.0), © Deque Systems.
  Ce fichier n'est **pas** intégré au site livré : il n'est chargé que par
  l'outillage de recette, jamais par l'application.
- **Mise à jour** : remplacer le fichier par la version publiée correspondante,
  puis relancer `powershell -File scripts/audit.ps1` et vérifier que le rapport
  `.recette/audit-a11y.json` reste à 0 violation critique ou sérieuse.
