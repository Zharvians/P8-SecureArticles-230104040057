const { ok, created } = require("../utils/response");
const ArticleService = require("../services/article.service");
const { articleCreateDto, articleUpdateDto } = require("../dtos/article.dto");

async function listArticles(req, res, next) {
    try {
        const result = await ArticleService.getAllArticles(req.query);
        return ok(res, result);
    } catch (err) {
        next(err);
    }
}

async function createArticle(req, res, next) {
    try {
        const article = await ArticleService.createArticle(req.body, req.user);
        return created(res, article);
    } catch (err) {
        next(err);
    }
}

async function updateArticle(req, res, next) {
    try {
        const updated = await ArticleService.updateArticle(req.params.id, req.body, req.user);

        if (!updated) {
            return res.status(404).json({ message: "article not found" });
        }

        return ok(res, updated, "updated");
    } catch (err) {
        next(err);
    }
}

async function deleteArticle(req, res, next) {
    try {
        const deleted = await ArticleService.deleteArticle(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "article not found" });
        }

        return ok(res, null, "deleted");
    } catch (err) {
        next(err);
    }
}

module.exports = { listArticles, createArticle, updateArticle, deleteArticle };
