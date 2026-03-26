const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth.middleware");


const adminController = require('../controller/admin/authController');
const bookingController = require("../controller/admin/bookingController");
const cmsController = require("../controller/admin/cmsController");
const contactController = require("../controller/admin/contactUsController");
const faqController = require("../controller/admin/faqController");
const ratingController = require("../controller/admin/ratingController");
const reportController = require("../controller/admin/reportController");
const transactionController = require("../controller/admin/transactionController");
const userController = require("../controller/admin/usercontroller");
const bannerController = require("../controller/admin/bannerController");





// 🔹 AUTH
router.post('/login', adminController.login);
router.post('/logout',  auth.verifyToken, adminController.logout);

// 🔹 PROFILE
router.get('/profile', auth.verifyToken, adminController.profile);
router.post('/updateprofile', auth.verifyToken,adminController.editProfile);

// 🔹 PASSWORD
router.post('/updatepassword',auth.verifyToken, adminController.resetPassword);

// 🔹 DASHBOARD
router.get('/dashboard', auth.verifyToken, adminController.dashboard);
router.post('/chartdata', adminController.chartData);

// 🔹 BANK
router.get('/bankdetails',auth.verifyToken, adminController.AdminBank);
router.post('/updatebank', auth.verifyToken, adminController.updateBankDetails);







//BANNER________________________________________________________________________________________________


// 🔹 ADD BANNER
router.post('/addbanner', auth.verifyToken, bannerController.addBanner);

// 🔹 GET ALL BANNERS
router.get('/bannerlist', auth.verifyToken,  bannerController.bannerList);

// 🔹 GET SINGLE BANNER
router.get('/bannerdetail/:id', auth.verifyToken, bannerController.bannerDetail);

// 🔹 UPDATE BANNER
router.post('/bannerupdate/:id', auth.verifyToken , bannerController.bannerUpdate);

// 🔹 DELETE BANNER
router.post('/bannerdelete/:id', auth.verifyToken, bannerController.bannerDelete);






//booking____________________________________________________________________________________________________

// 🔹 ALL BOOKINGS (with search, filter, pagination)
router.get('/bookinglist', auth.verifyToken, bookingController.bookingList);

// 🔹 DELETE BOOKING
router.delete('/bookingdelete/:id', auth.verifyToken, bookingController.bookingDelete);

// 🔹 ACTIVE BOOKINGS
router.get('/activebookinglist', auth.verifyToken, bookingController.activeBookinglist);

// 🔹 COMPLETED BOOKINGS
router.get('/bookingcompleted', auth.verifyToken, bookingController.bookingCompleted);

// 🔹 DRIVER BOOKINGS
router.get('/driverride/:id', auth.verifyToken, bookingController.bookingDriverList);



//  CSM____________________________________________________________________________________________________________________________



// 🔹 PRIVACY POLICY
router.get('/privacypolicy', cmsController.privacy_policy);
router.post('/privacypolicy', auth.verifyToken, cmsController.privacypolicy);

// 🔹 ABOUT US
router.get('/aboutus', cmsController.aboutus);
router.post('/aboutus', auth.verifyToken, cmsController.updateabout);

// 🔹 TERMS & CONDITIONS
router.get('/termsconditions', cmsController.term);
router.post('/termsconditions', auth.verifyToken, cmsController.updateterm);



//  CONTACT US_______________________________________________________________________________________________________________________



// 🔹 GET ALL CONTACTS (list with search, filter, pagination)
router.get('/contactList', auth.verifyToken, contactController.contactGet);

// 🔹 GET SINGLE CONTACT
router.get('/contact-detail/:id', auth.verifyToken, contactController.contactView);

// 🔹 DELETE CONTACT
router.delete('/contact-delete/:id', auth.verifyToken, contactController.contactDelete);





//faq_______________________________________________________________________________________________________________________________


// 🔹 CREATE FAQ
router.post('/addfaq', auth.verifyToken, faqController.createFAQ);

// 🔹 GET ALL FAQS
router.get('/faqlist', auth.verifyToken, faqController.FAQList);

// 🔹 GET SINGLE FAQ
router.get('/faqdetail/:id', auth.verifyToken, faqController.FAQDetail);

// 🔹 UPDATE FAQ
router.put('/updatefaq/:id', auth.verifyToken, faqController.FAQUpdate);

// 🔹 DELETE FAQ
router.delete('/faqdelete/:id', auth.verifyToken, faqController.FAQDelete);



// ratings _____________________________________________________________________

// 🔹 GET ALL RATINGS
router.get('/ratinglist', auth.verifyToken, ratingController.ratingList);

// 🔹 DELETE RATING
router.post('/ratingdelete/:id', auth.verifyToken, ratingController.ratingDelete);




//__________________________________________________________________________________________________________________
// REPORTS (COMPLAINTS) _______________________________________________________

// 🔹 GET ALL REPORTS (with search, filter, pagination)
router.get('/reportlist', auth.verifyToken, reportController.reportList);

// 🔹 DELETE REPORT
router.post('/reportdelete/:id', auth.verifyToken, reportController.reportDelete);




// TRANSACTIONS ________________________________________________________________

// 🔹 GET ALL TRANSACTIONS (with search, filter, pagination)
router.get('/transactionlist', auth.verifyToken, transactionController.transactionList);

// 🔹 DELETE TRANSACTION
router.delete('/transactiondelete/:id', auth.verifyToken, transactionController.transactionDelete);











// USER_________________________________________________________________________________________________________

// 🔹 GET ALL USERS (customers only , not drivers)
router.get('/userlist', auth.verifyToken, userController.userList);

// 🔹 UPDATE USER STATUS (active / inactive)
router.post('/userStatus', auth.verifyToken, userController.userStatus);

// 🔹 DELETE USER
router.post('/userDelete/:id', auth.verifyToken, userController.userDelete);


// driver.

// 🔹 GET ALL DRIVERS (with rating + reviews)
router.get('/driverlist', auth.verifyToken, userController.driverList);

// 🔹 APPROVE / REJECT DRIVER
router.post('/approveDriver', auth.verifyToken, userController.approveDriver);



//document
// 🔹 DOCUMENT VERIFICATION (driver)
router.post('/documentVerified', auth.verifyToken, userController.documentVerified);

// 🔹 DRIVER DOCUMENT LIST (vehicle + details)
router.get('/document', auth.verifyToken, userController.doucmentList);


//  (BLOCK / SUSPEND) 

// 🔹 BLOCK / UNBLOCK USER (permanent)
router.post('/blockstatus', auth.verifyToken, userController.block);

// 🔹 SUSPEND / UNSUSPEND USER (temporary)
router.post('/suspendstatus', auth.verifyToken, userController.suspend);








module.exports = router;