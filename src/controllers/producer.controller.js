const Producer = require('../models/producer.model');

exports.createProducer = async (req, res) => {
    try {
        const producer = new Producer(req.body);
        await producer.save();
        res.status(201).json(producer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getProducers = async (req, res) => {
    try {
        const producers = await Producer.find();
        res.json(producers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getProducerById = async (req, res) => {
    try {
        const producer = await Producer.findById(req.params.id);
        res.json(producer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProducer = async (req, res) => {
    try {
        const producer = await Producer.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(producer);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteProducer = async (req, res) => {
    try {
        await Producer.findByIdAndDelete(req.params.id);
        res.json({ message: 'Productora eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};