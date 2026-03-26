
const db = require('../../models');  // Gives access to database models (users, etc.)
const helper = require('../../utils/helper');
const jwt = require("jsonwebtoken");
const { Validator } = require('node-input-validator');


module.exports = {
    getAllFaqs: async (req, res) => {
        try {
            const userId = req.user?.id;
            if (!userId) {
                return helper.failure(res, "User ID is missing");
            }
            const data = await db.faqs.findAll();
            return helper.success(res, "FAQ data fetched successfully", data);

        } catch (error) {
            return helper.failure(res, "An error occurred while fetching FAQ data");
        }
    },
    getFaqs: async (req, res) => {
        try {
            const { id } = req.params
            const data = await db.faqs.findOne({ where: { id } })
            return helper.success(res, "Faq fetched successfully", data)
        } catch (error) {
            return helper.failure(res, "Something Went Wrong")
        }
    },



      createContactUs: async (req, res) => {
            try {
                const v = new Validator(req.body, {
                    name: "required",
                    email: "required|email",
                    message: "required",
                    phoneNumber: "required",
                    countryCode: "required",
                });
    
                const errorsResponse = await helper.checkValidation(v);
                if (errorsResponse) {
                    return helper.failure(res, errorsResponse);
                }
               
                // prepare data for database
                const supportData = {
                    name: req.body.name,
                    email: req.body.email,
                    message: req.body.message,
                    phoneNumber: req.body.phoneNumber,
                    countryCode: req.body.countryCode,
                    location: req.body.location || null,
                };
                        // Save Contact Request in Database        
    
                const create_contact = await db.contactus.create(supportData);
    
                return helper.success(
                    res,
                    "Information submitted successfully.",
                    create_contact
                );
            } catch (error) {
                return helper.failure(res, "Something went wrong. Please try again.");
            }
        },



            // this api is used to getCmsContent but it is not putting data in cms , that is done by admin
            getCmsContent: async (req, res) => {
                try {
                    // user have to select type , type is field in model as string
                    const { type } = req.query;
                    if (![1, 2, 3].includes(Number(type))) {
                        return helper.failure(
                            res,
                            "Invalid type. Use 1 for Privacy Policy, 2 for About us , 3 for Terms and Conditions."
                        );
                    }
        
                    // fetch the content in database on the basis  type
                    const cmsContent = await db.cms.findOne({
                        where: {
                            type: Number(type),
                        },
                    });
        
                    if (!cmsContent) {
                        return helper.failure(res, "Content not found.");
                    }
                       
                    // generate  message based on type
                    let message = "";
                    switch (Number(type)) {
                        case 1:
                            message = "Privacy policy guidelines retrieved successfully.";
                            break;
                        case 2:
                            message = "About us content retrieved successfully.";
                            break;
                        case 3:
                            message = "Terms and conditions retrieved successfully.";
        
                            break;
                    }
        
                    return helper.success(res, message, cmsContent);
                } catch (error) {
                    return helper.failure(res, error);
                }
            },
        
        
}