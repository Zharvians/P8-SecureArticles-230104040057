function toArticleDTO(article) {
  return {
    id: article.id,
    title: article.title,
    slug: article.slug,
    content: article.content,
    status: article.status,
    tags: article.tags,
    author: article.author,
    createdAt: article.createdAt,
    updatedAt: article.updatedAt
  };
}

function toArticleListDTO({ page, limit, total, results }) {
  return {
    page,
    limit,
    total,
    results: results.map(toArticleDTO),
  };
}

module.exports = { toArticleDTO, toArticleListDTO };
