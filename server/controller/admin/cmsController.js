const db = require('../../models'); 
const helper = require('../../utils/helper');

module.exports = {


    // here we are creating only get and update api , not  create. coz data pehle se hoga, not responsibililty of admin , as per this app


    //  get  privacy policy content
    privacy_policy: async (req, res) => {
        try {
            let data = await db.cms.findOne({ where: { type: 1 } });
            return res.status(200).json({ message: "Privacy policy retrieved successfully.", data });
        } catch (error) {
           return helper.error(res, error)
        }
    },

    // update privacy policy content
    privacypolicy: async (req, res) => {
        try {
            const { content } = req.body;
            await db.cms.update({ content }, { where: { type: 1 } });
            return res.status(200).json({ message: "Privacy policy updated successfully." });
        } catch (error) {
          return helper.error(res, error)
        }
    },

    //get content
    aboutus: async (req, res) => {
        try {
            let data = await db.cms.findOne({ where: { type: 2 } });
            return res.status(200).json({ message: "About Us retrieved successfully.", data });
        } catch (error) {
          return helper.error(res, error)
        }
    },

    // update content
    updateabout: async (req, res) => {
        try {
            const { content } = req.body;
            await db.cms.update({ content }, { where: { type: 2 } });
            return res.status(200).json({ message: "About Us updated successfully." });
        } catch (error) {
          return helper.error(res, error)
        }
    },

    // get content
    term: async (req, res) => {
        try {
            let data = await db.cms.findOne({ where: { type: 3 } });
            return res.status(200).json({ message: "Terms and Conditions retrieved successfully.", data });
        } catch (error) {
          return helper.error(res, error)
        }
    }, 

    // update content
    updateterm: async (req, res) => {
        try {
            const { content } = req.body;
            await db.cms.update({ content }, { where: { type: 3 } });
            return res.status(200).json({ message: "Terms and Conditions updated successfully."});
        } catch (error) {
          return helper.error(res, error)
        }
    }
};
