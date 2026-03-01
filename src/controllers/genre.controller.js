const Genre = require('../models/genre.model');

exports.createGenre = async (req, res) => {
    try {
        const genre = new Genre(req.body);
        await genre.save();
        res.status(201).json(genre);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getGenres = async (req, res) => {
    try {
        const genres = await Genre.find();
        res.json(genres);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getGenreById = async (req, res) => {
    try {
        const genre = await Genre.findById(req.params.id);
        res.json(genre);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateGenre = async (req, res) => {
    try {
        const genre = await Genre.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(genre);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteGenre = async (req, res) => {
    try {
        await Genre.findByIdAndDelete(req.params.id);
        res.json({ message: 'Género eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};