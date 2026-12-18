# EGM Office – Thème Tcheezebox

Une pièce aux couleurs de **Tcheezebox** (photobooths pour l'événementiel) pour
[EGM Office](https://github.com/bastlam/egm-vscode-copilot), l'extension VS Code qui anime
les revues EGM : une soirée photobooth, dans le marine, le jaune, le rose et l'orange adoucis de la
marque.

- **Décor** : toile de fond marine avec le logo blanc (l'éclair et TCHEEZEBOX) et un néon rose
  « SMILE » ; guirlande d'ampoules, mur de photos instantanées, projecteurs sur une poutre ;
  moquette marine, tapis rouge jusqu'à l'entrée entre poteaux dorés et
  cordons de velours ; tables sombres dont l'écran montre la photo en direct et flashe pendant
  le travail ; fauteuils de réalisateur, bornes photo dans les coins, disque de lumière devant
  l'éléphant ; un appareil photo instantané dont l'objectif est l'aquarium des goldfish.
- **Personnages** : l'éléphant en photographe (appareil en bandoulière, pin's éclair), les
  goldfish en invités (lunettes de fête jaunes, boa rose), Willy en petit photobooth sur pattes
  qui imprime sa bande.
- **Rapports** : des bandes photo de trois clichés, grises une fois lues.

## Installer

Il faut **EGM Office 0.43.0 ou plus récent**, qui lit les thèmes des autres extensions.

1. Téléchargez `egm-office-theme-tcheezebox-<version>.vsix` depuis la
   [dernière release](https://github.com/bastlam/egm-office-theme_tcheezebox/releases/latest).
2. Installez-le : `code --install-extension egm-office-theme-tcheezebox-<version>.vsix`
   (ou **Extensions : Installer à partir de VSIX…** dans la palette).
3. Palette : **EGM Office : Changer le thème du bureau**, puis **Tcheezebox** sous « Thèmes
   des extensions ».

L'installation ne change rien d'elle-même : le thème est proposé, jamais imposé. « Aléatoire »
peut aussi le tirer. Le choix est enregistré dans les réglages `egmOffice.theme`
(« Thème d'une extension ») et `egmOffice.extensionTheme`
(`bastlam.egm-office-theme-tcheezebox/tcheezebox`).

## Développer

- Le thème : [`themes/tcheezebox.js`](themes/tcheezebox.js), écrit selon le guide d'EGM Office
  [`COMPANY-THEMES.md`](https://github.com/bastlam/egm-vscode-copilot/blob/main/office/media/themes/COMPANY-THEMES.md)
  (contrat `themesApi: 1`).
- Tests : `npm test` (Node 22+). Ils chargent `sprites.js` et `themes/kit.js` d'EGM Office
  depuis un dossier voisin `../egm-vscode-copilot`, ou depuis `EGM_OFFICE_MEDIA`.
- VSIX : `python tools/build_vsix.py` → `dist/egm-office-theme-tcheezebox-<version>.vsix`.
- Release : montez `version` dans `package.json`, complétez le CHANGELOG, puis poussez un tag
  `vX.Y.Z`. Le workflow [Release](.github/workflows/release.yml) teste, construit le VSIX, le
  publie dans la release et atteste sa provenance.
