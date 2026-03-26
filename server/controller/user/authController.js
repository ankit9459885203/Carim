const db = require('../../models');  // Gives access to database models (users, etc.)
const helper = require('../../utils/helper');
const { Validator } = require('node-input-validator');
const jwt = require("jsonwebtoken");

module.exports = {

    // flow-  client sends phone + country code + role  
               // we validate the request
               // check user already exists or not , if yes then update otp , if new user then create account
               // genrate jwt token 
               // save login time
               // return user + token + otp.
    login: async (req, res) => {
        try {
            const v = new Validator(req.body, {
                countryCode: "required",
                phoneNumber: "required",
                role: "required"
            });

            const errorsResponse = await helper.checkValidation(v);
            if (errorsResponse) {
                return helper.failure(res, errorsResponse);
            }
// device token is for push notification , it got genrates when you install a app in your phone.
// device type tells mobile type(android , i phone)  , becuase push notification feature requires this 
            const {
                deviceToken,
                deviceType,
                phoneNumber,
                countryCode,
                role,
            } = req.body;

               // checking if user  already exist
            const existingUser = await db.users.findOne({
                where: {
                    phoneNumber: phoneNumber,
                    countryCode: countryCode,
                    role: role,
                    deletedAt: null
                }
            });
         // variable for  later use
            let user;
            let isNewUser = false;

             // generating otp
              const otp = Math.floor(1000 + Math.random() * 9000).toString();
    const rideOtp = Math.floor(1000 + Math.random() * 9000).toString();

      // action - if user already exist , user status zero means user is deactivated
            if (existingUser) {
                if (existingUser.status === "0") {
                    return helper.failure(res, 'Your account has been deactivated by admin.');
                }
              
                //  if status is not zero then saving existing user
                user = existingUser;

                // update otp

                await db.users.update(
                    {
                        otp: otp,
                        rideOtp:rideOtp,
                        updatedAt: helper.unixTimestamp()
                    },
                    { where: { id: user.id } }
                );

                //  saving otp and ride opt for existing user as updated user in  above created variable,  ( user , newUser)

                user = await db.users.findOne({
                    where: { id: user.id, deletedAt: null }
                });
            } else {
                //  else case where he is not a existing user  but what if he is using the same phone number that already exists
                const userWithSamePhone = await db.users.findOne({
                    where: {
                        phoneNumber: phoneNumber,
                        countryCode: countryCode,
                        deletedAt: null
                    }
                });

                if (userWithSamePhone) {
                    return helper.failure(res, 'Phone number already registered with a different role');
                }
    
                // create new user
                user = await db.users.create({
                    countryCode: countryCode,
                    phoneNumber: phoneNumber,
                    role: role,
                    deviceToken: deviceToken || null,
                    deviceType: deviceType || null,
                    loginTime: helper.unixTimestamp(),
                    otp: otp,
                    rideOtp:rideOtp,
                    status: "1"
                });

                isNewUser = true; // mark as new user,  used later for response messaeg
            }
                       
            // generate login time ( stores the time of login)
            const loginTime = helper.unixTimestamp();
           
            // genrate jwt token
            const token = jwt.sign(
                { loginTime: loginTime, id: user.id , role: user.role},
                process.env.JWT_SECRET
            );

            const updateData = {
                loginTime: loginTime,
                updatedAt: helper.unixTimestamp()
            };

            if (deviceToken) {
                updateData.deviceToken = deviceToken;
                updateData.deviceType = deviceType || null;
            }
                 // update user  login info , with updated data(login time & updated time)
            await db.users.update(
                updateData,
                { where: { id: user.id } }
            );
                 // fetching final updated user
            const updatedUser = await db.users.findOne({
                where: { id: user.id, deletedAt: null }
            });
           
            //converting sequelize  object in to normal json, adds token and otp
            const responseData = {
                ...updatedUser.toJSON(),
                token: token
            };
            responseData.otp = otp;
            if (isNewUser) {
                return helper.success(res, 'Account created successfully. OTP sent for verification.', responseData);
            }
          
            // return response
            return helper.success(res, 'OTP sent successfully for verification', responseData);

        } catch (error) {
            console.error('Login error:', error);
            return helper.failure(res, 'Something went wrong');
        }
    },

    //  verifyOtp API → verify OTP and login user

   verifyOtp: async (req, res) => {
        try {
            const v = new Validator(req.body, {
                otp: 'required',
                countryCode: 'required',
                phoneNumber: 'required',
            });

            let errorsResponse = await helper.checkValidation(v);
            if (errorsResponse) {
                return helper.failure(res, errorsResponse);
            }
             
            // find the user in database
            let user = await db.users.findOne({
                where: {
                    phoneNumber: req.body.phoneNumber,
                    countryCode: req.body.countryCode,
                    deletedAt: null
                },
            });

            if (!user) {
                return helper.failure(res, 'User not found.');
            }

            if (user.status === 0) {
                return helper.failure(res, "Your account is in-active by Admin. Please contact the admin for assistance."); // Changed from failure to failure
            }
                // verify otp , otp entered by user vs opt stored in database
            if (req.body.otp == user.otp) {
                const loginTime = helper.unixTimestamp(); // genrate login time
          
                // genrate jwt token
                const token = jwt.sign(
                    { loginTime: loginTime, id: user.id , role: user.role},
                    process.env.JWT_SECRET
                );
            
                // update opt , marking otp as verified 1  , clearing otp with 0 , so same opt cannot be reused
                await db.users.update(
                    {
                        otpVerify: "1",
                        otp: 0,
                        loginTime: loginTime
                    },
                    { where: { id: user.id } }
                );
                
                // fetch updated user 
                const updated = await db.users.findOne({
                    where: {
                        phoneNumber: req.body.phoneNumber,
                        countryCode: req.body.countryCode
                    }
                });
                
                // send success response , updated is sequlize model instance , not a plain js object . hence converting to json
               // This spread operator copies all properties of the object into a new object.
                return helper.success(res, 'OTP verified successfully.', {
                    ...updated.toJSON(),
                    token: token
                });

            } else {
                return helper.failure(res, 'OTP does not match.');
            }
        } catch (error) {
            return helper.failure(res, 'Something went wrong');
        }
    },

  resendOTP: async (req, res) => {
        try {
            const v = new Validator(req.body, {
                countryCode: "required",
                phoneNumber: "required",
            });

            const errorsResponse = await helper.checkValidation(v);
            if (errorsResponse) {
                return helper.failure(res, errorsResponse);
            }
           
            // extract data from request
            const { countryCode, phoneNumber } = req.body;
             
            // find user in database
            const user = await db.users.findOne({
                where: {
                    phoneNumber,
                    countryCode,
                    deletedAt: null
                },
                raw: true  // This makes Sequelize return plain object instead of model instance.
            });

            if (!user) {
                return helper.failure(res, "User not found");
            }
            
            // generate otp
            const otp = Math.floor(1000 + Math.random() * 9000).toString();
            
            // update otp in database , but otp is not verified yet , it is done in above verigy otp logic
            await db.users.update(
                {
                    otp: otp,
                    otpVerify: "0",
                },
                {
                    where: {
                        id: user.id,
                    },
                }
            );

            return helper.success(res, "OTP Re-sent Successfully",{otp});
        } catch (error) {
            return helper.failure(res, "OTP Not Sent!");
        }
    },


   // it is a protected route(user must be logged in) , that why we see  req.user.id , this comes from jwt middleware
     //createAccount is used when the user is creating their profile for the first time. after the signup  by using otp system.
   createAccount: async (req, res) => {
         try {
             let profile = await db.users.findOne({
                 where: {
                     id: req.user.id,
                 },
             });
             const rideOtp = Math.floor(1000 + Math.random() * 9000).toString();
 
             // prepare updated profile data , also adding ride otp field with it
             // this is not a good desing  , here account create hote hi ride otp bhi genrate hoyega jo me driver k saath share krunga.
             const updatedProfileData = {
                 ...req.body,
                 rideOtp: rideOtp
             };  
 
             // update user profile in database
             await db.users.update(updatedProfileData, {
                 where: {
                     id: req.user.id,
                 },
             });
 
             // Fetch Updated Profile
             profile = await db.users.findOne({
                 where: {
                     id: req.user.id,
                 },
                 raw: true,
             });
             return helper.success(res, "Profile addeed successfully.", profile);
         } catch (error) {
             return helper.failure(res, "An error occurred while added the profile.");
         }
     },
 

   logout: async (req, res) => {
        try {
            let loginTime = helper.unixTimestamp();
            await db.users.update(
                {
                    deviceToken: "",
                    loginTime: loginTime,
                },
                {
                    where: {
                        id: req.user.id,
                    },
                }
            );

            return helper.success(res, "Logout Successfully", {});
        } catch (error) {
            return helper.failure(res, "Error during account logout.", {});

        }
    },

  
    };