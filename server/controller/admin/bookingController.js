const db = require("../../models");
const helper = require('../../utils/helper');

module.exports = {

    // booking list (search , datefilter , driver and user information)
    bookingList: async (req, res) => {
        try {  

            // pagination (which page number , page limit)
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const offset = (page - 1) * limit;

            // query
            const search = req.query.search || "";
            const dateFilter = req.query.dateFilter || "all";

            const whereClause = {}; // filter object
            // getting both user and driver from user table
            const includeClause = [
                {
                    model: db.users,
                    as: 'driverbook',
                    required: false,
                },
                {
                    model: db.users,
                    as: 'userbook',
                    required: false,
                }
            ];

            // Date filter
            if (dateFilter !== 'all') {
                const daysAgo = parseInt(dateFilter, 10);
                if (!isNaN(daysAgo)) {
                    const startDate = new Date();
                    startDate.setDate(startDate.getDate() - daysAgo);
                    whereClause.createdAt = {
                        [db.Sequelize.Op.gte]: startDate,
                    };
                }
            }
 
            // search logic
            if (search) {
                const searchConditions = [];
//search by driver name
                searchConditions.push({
                    '$driverbook.name$': {
                        [db.Sequelize.Op.like]: `%${search}%`
                    }
                });

                // search by userName
                searchConditions.push({
                    '$userbook.name$': {
                        [db.Sequelize.Op.like]: `%${search}%`
                    }
                });

              // search by booking id
                if (!isNaN(search)) {
                    searchConditions.push({
                        id: parseInt(search)
                    });
                }

                whereClause[db.Sequelize.Op.or] = searchConditions;
            }
           
            // count total records,  distinct is true coz   JOIN  duplicates rows
            const totalBookings = await db.bookings.count({
                where: whereClause,
                distinct: true,
                col: 'id',
                include: includeClause
            });
 
            // fetch data
            const bookings = await db.bookings.findAll({
                where: whereClause,
                offset: offset,
                limit: limit,
                order: [["id", "DESC"]],
                include: includeClause,
                subQuery: false,
            });

            return helper.success(res, "All bookings details", {
                data: bookings,
                total: totalBookings,
                page,
                limit,
                totalPages: Math.ceil(totalBookings / limit),
            });
        } catch (error) {
            console.error("Booking list error:", error);
            return helper.error(res, error.message);
        }
    },

    //booking delete
    bookingDelete: async (req, res) => {
        try {
            const { id } = req.params;

            const League = await db.bookings.findOne({ where: { id } });
            await db.bookings.destroy({ where: { id } });

            return helper.success(res, "Booking deleted successfully");
        } catch (error) {
            return helper.error(res, error.message);
        }
    },

    // list of active rides (ongoing rides)
    // first three fields provides pagination.
    activeBookinglist: async (req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const offset = (page - 1) * limit;

            const search = req.query.search || "";
            const dateFilter = req.query.dateFilter || "all";
            const statusFilter = req.query.statusFilter || "all"; // Add status filter

            const whereClause = {
                // Only show status 1 and 2 (Arrived and Ride Started)
                status: {
                    [db.Sequelize.Op.in]: ["1", "2"]
                }
            };
          
            // join driver and user from same user table
            const includeClause = [
                {
                    model: db.users,
                    as: 'driverbook',
                    required: false,
                },
                {
                    model: db.users,
                    as: 'userbook',
                    required: false,
                }
            ];

            // Date filter
            if (dateFilter !== 'all') {
                const daysAgo = parseInt(dateFilter, 10);
                if (!isNaN(daysAgo)) {
                    const startDate = new Date();
                    startDate.setDate(startDate.getDate() - daysAgo);
                    whereClause.createdAt = {
                        [db.Sequelize.Op.gte]: startDate,
                    };
                }
            }

            // Status filter for active bookings
            if (statusFilter !== 'all') {
                whereClause.status = statusFilter; // Override to show specific status
            }

            if (search) {
                const searchConditions = [];

                searchConditions.push({
                    '$driverbook.name$': {
                        [db.Sequelize.Op.like]: `%${search}%`
                    }
                });

                searchConditions.push({
                    '$userbook.name$': {
                        [db.Sequelize.Op.like]: `%${search}%`
                    }
                });

                if (!isNaN(search)) {
                    searchConditions.push({
                        id: parseInt(search)
                    });
                }

                whereClause[db.Sequelize.Op.or] = searchConditions;
            }

            const totalBookings = await db.bookings.count({
                where: whereClause,
                distinct: true,
                col: 'id',
                include: includeClause
            });

            const bookings = await db.bookings.findAll({
                where: whereClause,
                offset: offset,
                limit: limit,
                order: [["id", "DESC"]],
                include: includeClause,
                subQuery: false,
            });

            return helper.success(res, "Active bookings details", {
                data: bookings,
                total: totalBookings,
                page,
                limit,
                totalPages: Math.ceil(totalBookings / limit),
            });
        } catch (error) {
            console.error("Active booking list error:", error);
            return helper.error(res, error.message);
        }
    },

    // Get all COMPLETED rides + calculate admin earnings
    /*
Fetch completed bookings , Apply filters (search + date)  , Join user + driver    , Calculate admin commission    ,Return response
    */
    bookingCompleted: async (req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const offset = (page - 1) * limit;
            const search = req.query.search || "";
            const dateFilter = req.query.dateFilter || "all";

            const whereClause = {
                status: "3"
            };
            const includeClause = [
                {
                    model: db.users,
                    as: 'driverbook',
                    required: false,
                },
                {
                    model: db.users,
                    as: 'userbook',
                    required: false,
                }
            ];

            if (dateFilter !== 'all') {
                const daysAgo = parseInt(dateFilter, 10);
                if (!isNaN(daysAgo)) {
                    const startDate = new Date();
                    startDate.setDate(startDate.getDate() - daysAgo);
                    whereClause.createdAt = {
                        [db.Sequelize.Op.gte]: startDate,
                    };
                }
            }

            if (search) {
                const searchConditions = [];

                searchConditions.push({
                    '$driverbook.name$': {
                        [db.Sequelize.Op.like]: `%${search}%`
                    }
                });

                searchConditions.push({
                    '$userbook.name$': {
                        [db.Sequelize.Op.like]: `%${search}%`
                    }
                });

                if (!isNaN(search)) {
                    searchConditions.push({
                        id: parseInt(search)
                    });
                }

                whereClause[db.Sequelize.Op.and] = [
                    { [db.Sequelize.Op.or]: searchConditions }
                ];
            }
                  
              // count query , prevent  duplicate rows due to joins
            const totalBookings = await db.bookings.count({
                where: whereClause,
                distinct: true,
                col: 'id',
                include: includeClause
            });
    
          // fetch data
            const bookings = await db.bookings.findAll({
                where: whereClause,
                offset: offset,
                limit: limit,
                order: [["id", "DESC"]],
                include: includeClause,
                subQuery: false,
            });
 // calaculate admin commission
            const processedBookings = await Promise.all(bookings.map(async (booking) => {
                const bookingData = booking.toJSON();

                if (bookingData.bookingPrice) {
                    try {
                        const adminUser = await db.users.findOne({
                            where: { role: "0" },
                            attributes: ['adminCommission']
                        });

                        if (adminUser && adminUser.adminCommission) {
                            const commissionPercentage = parseFloat(adminUser.adminCommission);
                            if (!isNaN(commissionPercentage) && commissionPercentage > 0) {
                                bookingData.adminAmount = (bookingData.bookingPrice * commissionPercentage) / 100;
                            } else {
                                bookingData.adminAmount = 0;
                            }
                        } else {
                            bookingData.adminAmount = 0;
                        }
                    } catch (error) {
                        console.error("Error calculating admin commission:", error);
                        bookingData.adminAmount = 0;
                    }
                } else {
                    bookingData.adminAmount = 0;
                }

                return bookingData;
            }));

            return helper.success(res, "All completed booking details", {
                data: processedBookings,
                total: totalBookings,
                page,
                limit,
                totalPages: Math.ceil(totalBookings / limit),
            });
        } catch (error) {
            return helper.error(res, error.message);
        }
    },

    // get bookings for a specific driver
    //  Admin → clicks driver → sees all rides of that driver
    bookingDriverList: async (req, res) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const limit = parseInt(req.query.limit) || 10;
            const offset = (page - 1) * limit;

            const search = req.query.search || "";
            const dateFilter = req.query.dateFilter || "all";
            const driverId = req.params.id;

            if (!driverId) {
                return helper.error(res, "Driver ID is required");
            }

            //filter
            const whereClause = {
                driverId: driverId
            };
   
            // user+driver
            const includeClause = [
                {
                    model: db.users,
                    as: 'driverbook',
                    required: false,
                },
                {
                    model: db.users,
                    as: 'userbook',
                    required: false,
                }
            ];
       // date filter
            if (dateFilter !== 'all') {
                const daysAgo = parseInt(dateFilter, 10);
                if (!isNaN(daysAgo)) {
                    const startDate = new Date();
                    startDate.setDate(startDate.getDate() - daysAgo);
                    whereClause.createdAt = {
                        [db.Sequelize.Op.gte]: startDate,
                    };
                }
            }
           
            // search by driver  , passenger , booking id
            if (search) {
                const searchConditions = [];

                searchConditions.push({
                    '$driverbook.name$': {
                        [db.Sequelize.Op.like]: `%${search}%`
                    }
                });

                searchConditions.push({
                    '$userbook.name$': {
                        [db.Sequelize.Op.like]: `%${search}%`
                    }
                });

                if (!isNaN(search)) {
                    searchConditions.push({
                        id: parseInt(search)
                    });
                }

                whereClause[db.Sequelize.Op.or] = searchConditions;
            }

            // count
            const totalBookings = await db.bookings.count({
                where: whereClause,
                distinct: true,
                col: 'id',
                include: includeClause
            });

            const bookings = await db.bookings.findAll({
                where: whereClause,
                offset: offset,
                limit: limit,
                order: [["id", "DESC"]],
                include: includeClause,
                subQuery: false,
            });

            return helper.success(res, "Driver bookings details", {
                data: bookings,
                total: totalBookings,
                page,
                limit,
                totalPages: Math.ceil(totalBookings / limit),
            });
        } catch (error) {
            return helper.error(res, error.message);
        }
    },

};
