
const db = require("../models");

const Komik = db.komik;
const Author = db.author;
const Genre = db.genre;

async function getAll(req, res) {
    try {
        const komik = await Komik.findAll({
            include: [
                {
                    model: Author,
                    as: "author",
                    attributes: ["id", "name", "email"]
                },
                {
                    model: Genre,
                    as: "genres",
                    through: {
                        attributes: []
                    }
                }
            ]
        });

        return res.status(200).json(komik);

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

async function create(req, res) {
    try {
        const {
            title,
            description,
            published_year,
            author_id,
            genre_ids
        } = req.body;

        const author = await Author.findByPk(author_id);

        if (!author) {
            return res.status(404).json({
                message: "Author tidak ditemukan."
            });
        }

        const image = req.file
            ? req.file.filename
            : null;

        const komik = await Komik.create({
            title,
            description,
            published_year,
            image,
            author_id
        });

        if (genre_ids && genre_ids.length > 0) {
            const genres = await Genre.findAll({
                where: {
                    id: genre_ids
                }
            });

            await komik.setGenres(genres);
        }

        const result = await Komik.findByPk(komik.id, {
            include: [
                {
                    model: Author,
                    as: "author"
                },
                {
                    model: Genre,
                    as: "genres",
                    through: {
                        attributes: []
                    }
                }
            ]
        });

        return res.status(201).json({
            message: "Komik berhasil ditambahkan.",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

async function update(req, res) {
    try {
        const { id } = req.params;

        const {
            title,
            description,
            published_year,
            author_id,
            genre_ids
        } = req.body;

        const komik = await Komik.findByPk(id);

        if (!komik) {
            return res.status(404).json({
                message: "Komik tidak ditemukan."
            });
        }

        await komik.update({
            title,
            description,
            published_year,
            author_id
        });

        if (genre_ids) {
            const genres = await Genre.findAll({
                where: {
                    id: genre_ids
                }
            });

            await komik.setGenres(genres);
        }

        const result = await Komik.findByPk(id, {
            include: [
                {
                    model: Author,
                    as: "author"
                },
                {
                    model: Genre,
                    as: "genres",
                    through: {
                        attributes: []
                    }
                }
            ]
        });

        return res.status(200).json({
            message: "Komik berhasil diperbarui.",
            data: result
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

async function remove(req, res) {
    try {
        const { id } = req.params;

        const komik = await Komik.findByPk(id);

        if (!komik) {
            return res.status(404).json({
                message: "Komik tidak ditemukan."
            });
        }

        await komik.destroy();

        return res.status(200).json({
            message: "Komik berhasil dihapus."
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}

module.exports = {
    getAll,
    create,
    update,
    remove
};
