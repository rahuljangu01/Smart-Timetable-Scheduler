const Subject = require('../models/Subject');

exports.addSubject = async (req, res) => {
    try {
        const { name, code, department } = req.body;
        const subject = new Subject({ name, code, department });
        await subject.save();
        res.status(201).json({ msg: 'Subject added successfully', subject });
    } catch (err) {
        res.status(500).json({ msg: 'Server Error' });
    }
};

exports.getSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find();
        res.json(subjects);
    } catch (err) {
        res.status(500).json({ msg: 'Server Error' });
    }
};