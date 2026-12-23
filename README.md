<p align="center">
  <img src="assets/favicon.png" width="96" height="96" alt="Logo Weatherly">
</p>

<h1 align="center">Weatherly</h1>

<p align="center">Application météo immersive en HTML, CSS et JavaScript natif.</p>

<p align="center"><a href="https://aaron-arn.github.io/Weatherly/"><b>Voir l'application en ligne</b></a></p>

## Aperçu

### Tableau de bord

**Paris, thème sombre**

![Tableau de bord Weatherly en thème sombre avec la météo de Paris](screenshots/dashboard-dark.webp)

**New York, thème clair**

![Tableau de bord Weatherly en thème clair avec la météo de New York](screenshots/dashboard-light.webp)

### Mode immersif

Paysages animés selon la saison, l'heure et la météo.

| New York, journée d'hiver | Paris, nuit d'hiver |
| :---: | :---: |
| ![Mode immersif à New York en journée d'hiver](screenshots/immersive-new-york.webp) | ![Mode immersif à Paris une nuit d'hiver](screenshots/immersive-paris.webp) |

| Tokyo, pluie de nuit | Buenos Aires, orage d'été |
| :---: | :---: |
| ![Mode immersif à Tokyo sous la pluie](screenshots/immersive-tokyo.webp) | ![Mode immersif à Buenos Aires sous un orage d'été](screenshots/immersive-buenos-aires.webp) |

### Recherche de ville

![Recherche de ville avec les suggestions pour Londres](screenshots/search-light.webp)

### Mobile

| Paris, thème sombre | New York, thème clair |
| :---: | :---: |
| ![Weatherly sur mobile en thème sombre, Paris](screenshots/mobile-dark.webp) | ![Weatherly sur mobile en thème clair, New York](screenshots/mobile-light.webp) |

## Fonctionnalités

- Météo actuelle, prévisions horaires sur 24 heures et prévisions sur 7 jours
- Recherche de ville, géolocalisation et jusqu'à 12 villes favorites
- Thèmes sombre et clair, degrés Celsius ou Fahrenheit
- Mode immersif avec paysages animés et ambiance sonore
- Interface adaptée au mobile

## Lancer en local

```bash
python -m http.server 4173
```

Ouvrir ensuite http://127.0.0.1:4173 dans un navigateur.

## Données

Données météo et géocodage fournis par [Open-Meteo](https://open-meteo.com/).
