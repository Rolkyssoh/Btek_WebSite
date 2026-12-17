-- Galerie optionnelle d'images de mise en avant par article :
-- tableau JSON [{ "src": "/images/...", "alt": "...", "width": 1600, "height": 900 }].
-- Les lignes existantes restent sans galerie (NULL) et continuent d'utiliser `image`.
ALTER TABLE "articles" ADD COLUMN "gallery" JSONB;
