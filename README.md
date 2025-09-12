# Application de redirection via requête

Cette application permet de rediriger des utilisateurs vers une URL cible à partir d'un identifiant court, via une requête HTTP. Elle est construite avec [NestJS](https://nestjs.com/) et utilise [Prisma](https://www.prisma.io/) pour la gestion de la base de données.

## Prérequis

- Node.js >=22
- npm/pnpm/yarn etc
- une base de donnée (PostgresSQL par défaut)

## Installation

1. Clonez le dépôt :
```bash
git clone https://github.com/MasterOnGh/AetheriaLinks.git
cd ./AetheriaLinks
```
2. Installez les dépendances :
```bash
pnpm install
# ou npm install
```

---
## Configuration de l’environnement
1. Crée un fichier `.env` à la racine du projet :
2. Plusieurs variables sont disponibles:

- DATABASE_URL: URL de connexion à la base de données, elle est lié au fichier `prisma/schema.prisma`
- PORT: Port sur lequel l’application va écouter (par défaut 3000)
- HOSTNAME: Nom d’hôte pour l’application (par défaut localhost)
- KEY_SPECIAL_REQUEST: Le mot de passe pour des requêtes spécifiques (ex: Renvoit tout les liens crée)

---

## Configuration de la base de données

1. Modifiez le fichier `prisma/schema.prisma` selon vos besoins.
2. Appliquez les migrations et générez le client Prisma :
```bash
npx prisma migrate dev
npx prisma generate
```

## Lancement de l’application

```bash
pnpm start
## ou npm run start
```

L’application sera disponible par défaut sur [http://localhost:3000](http://localhost:3000).

## Utilisation

Pour rediriger via un identifiant court:

- Accédez à : `GET /:id`
- Exemple : `GET http://localhost:3000/abc123`

Si l’identifiant existe, l’utilisateur sera redirigé vers l’URL cible.

### Exemple de création d’un lien

```http
POST /links/add
Content-Type: application/json

{
  "url": "abc123"
}
```


---

Ceci est un petit projet. Il n'y a pas de grande ambition avec ce projet, mais il pourrai évoluer dans le temps.
