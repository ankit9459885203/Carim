const db = require('../../models');  // Gives access to database models (users, etc.)
const helper = require('../../utils/helper');
const { Validator } = require('node-input-validator');
const jwt = require("jsonwebtoken");

module.exports = {

    


 // used to enable or disable push notification
 // number enum was string  in user, that why using parseInt , 10 menas  base 10 number system ( 1,2,3,4,5,6,7,8,9)

    notificationOnOff: async (req, res) => {
        try {
            const isNotificationOn = parseInt(req.body.isNotificationOn, 10);

            // only 0 and 1 are allowed

            if (![0, 1].includes(isNotificationOn)) {
                return helper.failure(res, "Invalid value. Use 1 or 0 as integer.");
            }

            let user = await db.users.findOne({
                where: { id: req.user.id },
                raw: true,
            });

            if (!user) {
                return helper.failure(res, "User not found.");
            }
              
            // condition , 1 selected then notification is on , otherwise notification off
            const msg = isNotificationOn === 1 ? "Notifications ON." : "Notifications OFF.";

            await db.users.update(
                { isNotificationOn: isNotificationOn.toString() },
                { where: { id: req.user.id } }
            );

            return helper.success(res, msg, { isNotificationOn: isNotificationOn });
        } catch (error) {
            return helper.failure(res, "Something went wrong.", {});
        }
    },


   

// driver register their vehicle in the system

     vehicleAdd: async (req, res) => {
        try {
            const v = new Validator(req.body, {
                vehicleBrand: "required",
                vehicleModel: "required",
                vehicleYear: "required",
                vehicleNumber: "required",
                vehicleColor: "required",
                vehicleDocument: "required",
                drivingLicence: "required"
            });

            const errorsResponse = await helper.checkValidation(v);
            if (errorsResponse) {
                return helper.failure(res, errorsResponse);
            }

            const {
                vehicleBrand,
                vehicleModel,
                vehicleYear,
                vehicleNumber,
                vehicleColor,
                vehicleDocument,
                drivingLicence
            } = req.body;

            // get driverId ,  coming from jwt middleware
            const driverId = req.user.id;
            
            // check if user exist and role must be driver
            const driver = await db.users.findOne({
                where: {
                    id: driverId,
                    role: "2"
                }
            });

            if (!driver) {
                return helper.failure(res, 'User not found or not authorized as driver');
            }
            
            // driver already added vehicle
            const existingVehicle = await db.vehicleDetails.findOne({
                where: { driverId }
            });

            if (existingVehicle) {
                return helper.failure(res, 'Vehicle already registered for this driver');
            }
          
            // check vehicle number uniqueness
            const existingVehicleNumber = await db.vehicleDetails.findOne({
                where: { vehicleNumber }
            });

            if (existingVehicleNumber) {
                return helper.failure(res, 'Vehicle number already registered');
            }


            // using transaction in new tryc catch block, this starts a new transaction session________________________________
            const transaction = await db.sequelize.transaction();
 
            // create vehicle record ,
            try {
                const vehicle = await db.vehicleDetails.create({
                    driverId: driverId,
                    vehicleBrand: vehicleBrand,
                    vehicleModel: vehicleModel,
                    vehicleYear: vehicleYear,
                    vehicleNumber: vehicleNumber,
                    vehicleColor: vehicleColor,
                    vehicleDocument: vehicleDocument,
                    drivingLicence: drivingLicence
                }, { transaction }); // it means run above query  inside transaction
          
                // update user profile , vehicle =1 menas driver has registered vehicle , profileComplete=1 menas profile setup compeletd
                await db.users.update(
                    { vehicle: "1", isProfileComplete: '1' },
                    {
                        where: { id: driverId },
                        transaction
                    }
                );

                await transaction.commit(); // after both quey succeed  commit transaction ,  now changes are permanently saved

                // fetch updated user
                const updatedUser = await db.users.findOne({
                    where: { id: driverId },
                });

                // prepare response 
                const responseData = {
                    id: vehicle.id,
                    vehicleBrand: vehicle.vehicleBrand,
                    vehicleModel: vehicle.vehicleModel,
                    vehicleYear: vehicle.vehicleYear,
                    vehicleNumber: vehicle.vehicleNumber,
                    vehicleColor: vehicle.vehicleColor,
                    vehicleDocument: vehicle.vehicleDocument,
                    drivingLicence: vehicle.drivingLicence,
                    userVehicleStatus: updatedUser.vehicle
                };

                return helper.success(res, 'Vehicle added successfully', responseData);

            } catch (error) {
                await transaction.rollback(); // if anythign fials in try block , rollback the whole
                throw error;
            }

        } catch (error) {
            return helper.failure(res, `Something went wrong while adding vehicle: ${error.message}`);
        }
    },

getProfile: async (req, res) => {
        try {
            const userId = req.user.id;

            const get_user_details = await db.users.findOne({
                where: { id: userId },
                raw: true,
            });

            if (!get_user_details) {
                return helper.error(res, "User not found.");
            }

            return helper.success(
                res,
                "Get user Profile Successfully.",
                get_user_details
            );
        } catch (error) {
            return helper.failure(res, "Something went wrong.");
        }
    },


     editProfile: async (req, res) => {
        try {
            let profile = await db.users.findOne({
                where: {
                    id: req.user.id,
                },
            });

  // instead of choosing slective field to edit and storing in variable , here i am getting all the fields and can do changes on it and updating it in  next line -  await db.users.update(updatedProfileData,
            const updatedProfileData = {
                ...req.body,
            };
            // update data in database
            await db.users.update(updatedProfileData, {
                where: {
                    id: req.user.id,
                },
            });

            // fetch  updated profile
            profile = await db.users.findOne({
                where: {
                    id: req.user.id,
                },
                raw: true,
            });
            return helper.success(res, "Profile updated successfully.", profile);
        } catch (error) {
            return helper.failure(res, "An error occurred while updating the profile.");
        }
    },


 

     
    // soft delete
  deleteAccount: async (req, res) => {
        try {
            const deletedAt = new Date();

             await db.users.update(
                {
                    deletedAt: deletedAt,
                },
                {
                    where: {
                        id: req.user.id,
                    },
                }
            );

            return helper.success(res, "Account deleted successfully.", {});
        } catch (error) {
            return helper.failure(res, "Error during account deletion.", {});
        }
    },






    home: async (req, res) => {
        try {
            const responseData = await db.banners.findAll();
            return helper.success(res, 'All banner detail.', responseData);
        } catch (error) {
            return helper.failure(res, "Something went wrong.");

        }
    },


    };