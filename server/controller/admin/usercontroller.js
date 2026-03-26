const db = require("../../models");
const helper = require('../../utils/helper');
const { Op, Model } = require("sequelize");


module.exports = {

    //  Fetches a list of normal users (not drivers/admins) with search, date filter, and pagination.
    userList: async (req, res) => {
        try {
            let { page, limit, search, dateFilter } = req.query;
            page = parseInt(page) || 1;
            limit = parseInt(limit) || 10;
            const offset = (page - 1) * limit;
            dateFilter = dateFilter || "all";

            const Op = db.Sequelize.Op;
            const whereCondition = { role: "1" };

            if (search && search.trim() !== "") {
                whereCondition[Op.or] = [
                    { name: { [Op.like]: `%${search}%` } },
                    { email: { [Op.like]: `%${search}%` } },
                ];
            }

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

            const { count, rows } = await db.users.findAndCountAll({
                where: whereCondition,
                offset,
                limit,
                order: [["id", "DESC"]],
            });

            return helper.success(res, "All users Detail", {
                data: rows,
                currentPage: page,
                totalPages: Math.ceil(count / limit),
                totalUsers: count,
            });
        } catch (error) {
            return helper.error(res, error.message);
        }
    },

   // Updates a user’s status (like active / blocked). 0 means block , 1 means unblock
    userStatus: async (req, res) => {
        try {
            const { id, status } = req.body;
            const user = await db.users.findOne({ where: { id } });
            await db.users.update({ status }, { where: { id } });
            const updatedUser = await db.users.findOne({ where: { id } });
            return helper.success(res, "User status updated successfully", { id: updatedUser.id, status: updatedUser.status });
        } catch (error) {
            return helper.error(res, error.message);
        }
    },

    // Deletes a user from the database using their id
    // this is doing hard delete ,   destroy() do the hard delete
    userDelete: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await db.users.findOne({ where: { id } });

            if (!user) {
                return helper.error(res, "User not found", 404);
            }
            await db.users.destroy({ where: { id } });
            return helper.success(res, "User deleted successfully");
        } catch (error) {
            return helper.error(res, error.message);
        }
    },

   // Fetches drivers list with pagination + search + date filter + average rating + total reviews
    driverList: async (req, res) => {
        try {
            let { page, limit, search, dateFilter } = req.query;
            page = parseInt(page) || 1;
            limit = parseInt(limit) || 10;
            const offset = (page - 1) * limit;
            dateFilter = dateFilter || "all";

            const Op = db.Sequelize.Op;
            const whereCondition = { role: "2" };

            if (search && search.trim() !== "") {
                whereCondition[Op.or] = [
                    { name: { [Op.like]: `%${search}%` } },
                    { email: { [Op.like]: `%${search}%` } },
                ];
            }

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

            const include = [
                {
                    model: db.reviewrating,
                    as: 'receivedRatings',
                    required: false,
                    attributes: []
                }
            ];

            const { count, rows } = await db.users.findAndCountAll({
                where: whereCondition,
                offset,
                limit,
                include,
                attributes: {
                    include: [
                        [
                            db.Sequelize.fn(
                                'COALESCE',
                                db.Sequelize.fn(
                                    'ROUND',
                                    db.Sequelize.fn('AVG', db.Sequelize.col('receivedRatings.rating')),
                                    2
                                ),
                                0
                            ),
                            'averageRating'
                        ],
                        [
                            db.Sequelize.fn('COUNT', db.Sequelize.col('receivedRatings.id')),
                            'totalReviews'
                        ]
                    ]
                },
                group: ['users.id'],
                subQuery: false,
                order: [["id", "DESC"]],
                distinct: true,
            });

            const formattedRows = rows.map(row => {
                const userData = row.toJSON();
                return {
                    ...userData,
                    averageRating: parseFloat(userData.averageRating) || 0,
                    totalReviews: parseInt(userData.totalReviews) || 0
                };
            });


            return helper.success(res, "All drivers Detail", {
                data: formattedRows,
                currentPage: page,
                totalPages: Math.ceil(count.length / limit),
                totalUsers: count.length,
            });
        } catch (error) {
            return helper.error(res, error.message);
        }
    },
    // Blocks or unblocks a user using a separate block field.
    // status is usually used for account active/inactive
    // suspend  is used for  temprory blck due to suspicious activity
    // block is used  to permanent ban the user due to misuse or fraud
    block: async (req, res) => {
        try {
            const { id, block } = req.body;
            const user = await db.users.findOne({ where: { id } });
            if (!user) {
                return helper.error(res, "User not found");
            }
            await db.users.update({ block }, { where: { id } });
            const updatedUser = await db.users.findOne({ where: { id } });
            return helper.success(res, "Block status updated successfully", {
                id: updatedUser.id,
                block: updatedUser.block,
                success: true
            });
        } catch (error) {
            return helper.error(res, error.message);
        }
    },
    // Suspends or unsuspends a user using a suspend field.
    // instead of status and block , this one is used for temprory
    suspend: async (req, res) => {
        try {
            const { id, suspend } = req.body;
            const user = await db.users.findOne({ where: { id } });
            if (!user) {
                return helper.error(res, "User not found");
            }
            await db.users.update({ suspend }, { where: { id } });
            const updatedUser = await db.users.findOne({ where: { id } });

            return helper.success(res, "Suspend status updated successfully", {
                id: updatedUser.id,
                suspend: updatedUser.suspend,
                success: true
            });
        } catch (error) {
            return helper.error(res, error.message);
        }
    },

    // Approves or rejects a driver account using an approve status. 
    // they are not immediately allowed to take rides , admin must verify there documents and then approve them
    approveDriver: async (req, res) => {
        try {
            const { id, approve } = req.body;
            const driver = await db.users.findOne({ where: { id, role: '2' } });
            if (!driver) {
                return helper.error(res, "Driver not found");
            }
            if (!['0', '1', '2'].includes(approve)) {
                return helper.error(res, "Invalid approval status");
            }
            await db.users.update({ approve }, { where: { id } });
            const updatedDriver = await db.users.findOne({ where: { id } });
            return helper.success(res, "Driver approval status updated successfully", {
                id: updatedDriver.id,
                approve: updatedDriver.approve,
                success: true
            });
        } catch (error) {
            return helper.error(res, error.message);
        }
    },
   

    // Updates the document verification status of a driver.
    documentVerified: async (req, res) => {
        try {
            const { id, documentVerify } = req.body;
            const driver = await db.users.findOne({ where: { id, role: '2' } });
            if (!driver) {
                return helper.error(res, "Driver not found");
            }
            if (!['0', '1', '2'].includes(documentVerify)) {
                return helper.error(res, "Invalid document verification status");
            }
            await db.users.update({ documentVerify }, { where: { id } });
            const updatedDriver = await db.users.findOne({ where: { id } });
            return helper.success(res, "Driver document verification status updated successfully", {
                id: updatedDriver.id,
                documentVerify: updatedDriver.documentVerify,
                success: true
            });
        } catch (error) {
            return helper.error(res, error.message);
        }
    },
    
//Give list of documents (driver + vehicle details)
    doucmentList: async (req, res) => {
        try {
            let { page, limit, search, dateFilter, driverId } = req.query;
            page = parseInt(page) || 1;
            limit = parseInt(limit) || 10;
            const offset = (page - 1) * limit;
            dateFilter = dateFilter || "all";

            const Op = db.Sequelize.Op;
            const whereCondition = { role: "2" };

            if (driverId && driverId.trim() !== "") {
                whereCondition.id = driverId;
            }

            if (search && search.trim() !== "") {
                whereCondition[Op.or] = [
                    { name: { [Op.like]: `%${search}%` } },
                    { email: { [Op.like]: `%${search}%` } },
                ];
            }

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

            const { count, rows } = await db.users.findAndCountAll({
                where: whereCondition,
                include: [
                    {
                        model: db.vehicleDetails,
                        as: 'vehicleDetail',
                        required: false,
                    }
                ],
                offset,
                limit,
                order: [["id", "DESC"]],
            });

            return helper.success(res, "All driver Detail", {
                data: rows,
                currentPage: page,
                totalPages: Math.ceil(count / limit),
                totalUsers: count,
            });
        } catch (error) {
            return helper.error(res, error.message);
        }
    },
}