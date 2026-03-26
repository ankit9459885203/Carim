const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");
const faqController = require("../controller/user/faqController");
const userAuthController = require("../controller/user/authController");
const userController = require("../controller/user/userController");

// ================= AUTH =================
router.post("/login", userAuthController.login);
router.post("/verify-otp", userAuthController.verifyOtp);
router.post("/resend-otp", userAuthController.resendOTP);
router.post("/logout", auth.verifyToken, userAuthController.logout);
router.post("/create-account", auth.verifyToken, userAuthController.createAccount);


// ================= user =================

router.get("/get-profile", auth.verifyToken, userController.getProfile);
router.put("/edit-profile", auth.verifyToken, userController.editProfile);
router.delete("/delete-account", auth.verifyToken, userController.deleteAccount);
router.post("/notificationOnOff", auth.verifyToken, userController.notificationOnOff);
router.post("/add-vehicle", auth.verifyToken, userController.vehicleAdd);
router.get("/home", userController.home);




// ================= faq =================
router.get("/faqs", auth.verifyToken, faqController.getAllFaqs);
router.get("/faqs/:id", faqController.getFaqs);
router.post("/contact-us", faqController.createContactUs);
router.get("/cms", faqController.getCmsContent);


module.exports = router;