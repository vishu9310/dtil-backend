
const path = require('path');
const fs = require('fs');
const Talent = require('../model/Talent');




const talentController = {
    // Create new talent application
    createTalent: async (req, res) => {
    try {
        const { name, email, message, category, phone_number, address, resume } = req.body;

        console.log("sdfgh",phone_number)
        let resumePath = null;
        if (req.file) {
            resumePath = req.file.filename; 
        }

        const talent = await Talent.create({
            name,
            email,
            message,
            category,
            phone_number: phone_number || null,
            address,
            resume: resumePath
        });

        res.status(201).json({
            success: true,
            message: 'Application submitted successfully!',
            data: talent
        });

    } catch (error) {
        console.error('Error creating talent application:', error);
        res.status(500).json({
            success: false,
            message: 'Error submitting application',
            error: error.message
        });
    }
},


    // Get all talent applications
    getAllTalents: async (req, res) => {
        try {
            const talents = await Talent.findAll({
                order: [['created_at', 'DESC']]
            });

            res.json({
                success: true,
                count: talents.length,
                data: talents
            });

        } catch (error) {
            console.error('Error fetching talents:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching applications',
                error: error.message
            });
        }
    },

    // Get single talent by ID
    getTalentById: async (req, res) => {
        try {
            const { id } = req.params;
            const talent = await Talent.findByPk(id);

            if (!talent) {
                return res.status(404).json({
                    success: false,
                    message: 'Application not found'
                });
            }

            res.json({
                success: true,
                data: talent
            });

        } catch (error) {
            console.error('Error fetching talent:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching application',
                error: error.message
            });
        }
    },

    // Update talent application
    updateTalent: async (req, res) => {
        try {
            const { id } = req.params;
            const { name, email, message, category, phone_number } = req.body;

            const talent = await Talent.findByPk(id);
            if (!talent) {
                return res.status(404).json({
                    success: false,
                    message: 'Application not found'
                });
            }

            // Handle file upload if provided
            let resumePath = talent.resume;
            if (req.file) {
                // Delete old file if exists
                if (resumePath) {
                    const oldFilePath = path.join(__dirname, '../uploads/', resumePath);
                    if (fs.existsSync(oldFilePath)) {
                        fs.unlinkSync(oldFilePath);
                    }
                }
                resumePath = req.file.filename;
            }

            await talent.update({
                name: name || talent.name,
                email: email || talent.email,
                message: message || talent.message,
                category: category || talent.category,
                phone_number: phone_number || talent.phone_number,
                resume: resumePath
            });

            res.json({
                success: true,
                message: 'Application updated successfully!',
                data: talent
            });

        } catch (error) {
            console.error('Error updating talent:', error);
            res.status(500).json({
                success: false,
                message: 'Error updating application',
                error: error.message
            });
        }
    },

    // Delete talent application
    deleteTalent: async (req, res) => {
        try {
            const { id } = req.params;
            const talent = await Talent.findByPk(id);

            if (!talent) {
                return res.status(404).json({
                    success: false,
                    message: 'Application not found'
                });
            }

            // Delete associated file if exists
            if (talent.resume) {
                const filePath = path.join(__dirname, '../uploads/', talent.resume);
                if (fs.existsSync(filePath)) {
                    fs.unlinkSync(filePath);
                }
            }

            await talent.destroy();

            res.json({
                success: true,
                message: 'Application deleted successfully!'
            });

        } catch (error) {
            console.error('Error deleting talent:', error);
            res.status(500).json({
                success: false,
                message: 'Error deleting application',
                error: error.message
            });
        }
    },

    // Get talents by category
    getTalentsByCategory: async (req, res) => {
        try {
            const { category } = req.params;
            const talents = await Talent.findAll({
                where: { category },
                order: [['created_at', 'DESC']]
            });

            res.json({
                success: true,
                count: talents.length,
                data: talents
            });

        } catch (error) {
            console.error('Error fetching talents by category:', error);
            res.status(500).json({
                success: false,
                message: 'Error fetching applications',
                error: error.message
            });
        }
    },

    // Search talents by name or email
    searchTalents: async (req, res) => {
        try {
            const { query } = req.query;
            const { Op } = require('sequelize');

            const talents = await Talent.findAll({
                where: {
                    [Op.or]: [
                        { name: { [Op.like]: `%${query}%` } },
                        { email: { [Op.like]: `%${query}%` } },
                        { category: { [Op.like]: `%${query}%` } }
                    ]
                },
                order: [['created_at', 'DESC']]
            });

            res.json({
                success: true,
                count: talents.length,
                data: talents
            });

        } catch (error) {
            console.error('Error searching talents:', error);
            res.status(500).json({
                success: false,
                message: 'Error searching applications',
                error: error.message
            });
        }
    }
};

module.exports = talentController;