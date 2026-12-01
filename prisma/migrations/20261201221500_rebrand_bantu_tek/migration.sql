-- Rebranding : remplace l'ancien nom de marque dans les contenus déjà en base.
UPDATE "articles"
SET
  "title" = replace("title", 'Af-consulting', 'BANTU-TEK'),
  "summary" = replace("summary", 'Af-consulting', 'BANTU-TEK'),
  "body" = replace("body", 'Af-consulting', 'BANTU-TEK'),
  "seoTitle" = replace("seoTitle", 'Af-consulting', 'BANTU-TEK'),
  "seoDescription" = replace("seoDescription", 'Af-consulting', 'BANTU-TEK'),
  "author" = replace("author", 'Af-consulting', 'BANTU-TEK'),
  "imageAlt" = replace("imageAlt", 'Af-consulting', 'BANTU-TEK');
