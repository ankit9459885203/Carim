const db = require("../../models");
const helper = require('../../utils/helper');
const { Op } = require("sequelize");


module.exports = {

// this is working on already existing dat , not creating contact us for first time


    // list contact  (with pagination + search + filter)
    contactGet: async (req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const offset = (page - 1) * limit;
            const search = req.query.search || "";
            const dateFilter = req.query.dateFilter || "all";
 
            // search condition
            const whereCondition = search
                ? {
                    [Op.or]: [
                        { name: { [Op.like]: `%${search}%` } },
                        { email: { [Op.like]: `%${search}%` } },
                    ],
                }
                : {};

                //date filter
            if (dateFilter !== 'all') {
                const daysAgo = parseInt(dateFilter, 10);
                if (!isNaN(daysAgo)) {
                    const startDate = new Date();
                    startDate.setDate(startDate.getDate() - daysAgo);

                    whereCondition.createdAt = {
                        [Op.gte]: startDate, 
                    };
                }
            }
        
            // count total records
            const totalContacts = await db.contactus.count({ where: whereCondition });

            const data = await db.contactus.findAll({
                where: whereCondition,
                limit,
                offset,
                order: [["id", "DESC"]],
            });

            return helper.success(res, "All contact details", {
                data,
                total: totalContacts,
                page,
                limit,
                totalPages: Math.ceil(totalContacts / limit),
            });
        } catch (error) {
            console.error("Error fetching contacts:", error);
            return helper.error(res, "Something went wrong", error);
        }
    },

    // get single contact
    contactView: async (req, res) => {
        try {
            const { id } = req.params;
            const data = await db.contactus.findByPk(id);
            return res.status(200).json({ message: true, data });
        } catch (error) {
            return helper.error(res, "Something went wrong", error);
        }
    },

    //delete contact
    contactDelete: async (req, res) => {
        try {
            const { id } = req.params;
            const data = await db.contactus.destroy({ where: { id } });
            return helper.success(res, "Contact deleted successfully");

        } catch (error) {
            return helper.error(res, "Something went wrong", error);
        }
    },
};
