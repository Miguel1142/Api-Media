const Director = require('../models/director.model');

exports.createDirector = async (req, res) => {
    try {
        const director = new Director(req.body);
        await director.save();
        res.status(201).json(director);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getDirectors = async (req, res) => {
    try {
        const directors = await Director.find();
        res.json(directors);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getDirectorById = async (req, res) => {
    try {
        const director = await Director.findById(req.params.id);
        res.json(director);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateDirector = async (req, res) => {
    try {
        const director = await Director.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(director);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteDirector = async (req, res) => {
    try {
        await Director.findByIdAndDelete(req.params.id);
        res.json({ message: 'Director eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};