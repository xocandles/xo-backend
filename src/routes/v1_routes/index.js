"use strict";
const router = require("express").Router();
const user = require("../../app/controller/user");
const isAuthenticated = require("../../middlewares/isAuthenticated");
const blog = require("../../app/controller/blogs");
const category = require("../../app/controller/category");
const product = require("../../app/controller/product");
const { upload } = require("../../app/services/fileUpload");
const setting = require("../../app/controller/setting");
const theme = require("../../app/controller/theme");
const { getStoreById } = require("../../app/controller/store");
const store = require("../../app/controller/store");
const stripe = require("../../app/controller/stripe");
const fragrance = require("../../app/controller/fragrance");


router.post("/login", user.login);
router.post("/signUp", user.signUp);
router.post("/sendOTP", user.sendOTP);
router.post("/verifyOTP", user.verifyOTP);
router.post("/changePassword", user.changePassword);
router.post(
    "/user/fileupload",
    upload.single("file"),
    user.fileUpload
);
router.get("/getuserlist/:type", isAuthenticated(["USER", "ADMIN", "SELLER"]), user.getUserList);
router.get("/getSellerList", isAuthenticated(["USER", "ADMIN", "SELLER"]), user.getSellerList);
router.post("/getInTouch", user.createGetInTouch);
router.get("/getInTouch/:id", user.updateGetInTouch);
router.get("/get-getInTouch", user.getGetInTouch);
router.delete("/user/delgetintouch/:id", user.deleteGetInTouch);

router.post("/add-subscriber", user.addNewsLetter);
router.get("/get-subscriber", user.getNewsLetter);
router.post("/del-subscriber", user.DeleteNewsLetter);
router.post(
  "/profile/changePassword",
  isAuthenticated(["USER", "ADMIN","SELLER"]),
  user.changePasswordProfile
);

router.get("/getProfile", isAuthenticated(["USER", "ADMIN", "SELLER"]), user.getProfile);
router.post("/updateProfile", isAuthenticated(["USER", "ADMIN", "SELLER"]), user.updateProfile);


//blogs
router.get("/getblogcategory", blog.getBloggCategory);
router.post(
    "/create-blog",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    blog.createBlog
);
router.get("/get-blog", blog.getBlog);
router.post(
    "/update-blog",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    blog.updateBlog
);
router.post("/getBlogById", blog.getBlogById);
router.post("/getBlogByCategory", blog.getBlogByCategory);
router.delete(
    "/delete-blog",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    blog.deleteBlog
);

//Category
router.get("/getCategoryById/:id", category.getCategoryById);
router.post(
    "/createCategory",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    category.createCategory
);
router.get("/getCategory", category.getCategory);
router.get("/getAllCategory", category.getAllCategory);

router.get("/getPopularCategory", category.getPopularCategory);
router.post(
    "/updateCategory",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    category.updateCategory
);
router.delete(
    "/deleteCategory/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    category.deleteCategory
);
router.post(
    "/deleteAllCategory",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    category.deleteAllCategory
);

//Fragrence
router.get("/getFragranceById/:id", fragrance.getFragranceById);
router.post(
    "/createFragrance",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    fragrance.createFragrance
);
router.get("/createFragrance", fragrance.createFragrance);
router.get("/getAllFragrance", fragrance.getAllFragrance);

router.get("/getPopularFragrance", fragrance.getPopularFragrance);
router.post(
    "/updateFragrance",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    fragrance.updateFragrance
);
router.delete(
    "/deleteFragrance/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    fragrance.deleteFragrance
);
router.post(
    "/deleteAllFragrance",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    fragrance.deleteAllFragrance
);


//Theme
router.get("/getThemeById/:id", theme.getThemeById);
router.post(
    "/createTheme",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    theme.createTheme
);
router.get("/getTheme", theme.getTheme);
router.post(
    "/updateTheme",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    theme.updateTheme
);
router.delete(
    "/deleteTheme/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    theme.deleteTheme
);
router.post(
    "/deleteAllCategory",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    theme.deleteAllTheme
);

//Product
router.get("/getProductById/:id", product.getProductById);
router.get("/getProductBycategoryId", product.getProductBycategoryId);
router.get("/getProductByType", product.getProductByType);

router.get("/getProductBythemeId/:id", product.getProductBythemeId);
router.post(
    "/createProduct",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.createProduct
);
router.get("/getProduct", product.getProduct);

router.post(
    "/updateProduct",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.updateProduct
);

router.get(
    "/topselling",
    // isAuthenticated(["USER", "ADMIN","SELLER"]),
    product.topselling
);

router.get(
    "/getnewitem",
    // isAuthenticated(["USER", "ADMIN","SELLER"]),
    product.getnewitem
);

router.get(
    "/getcolors",
    // isAuthenticated(["USER", "ADMIN","SELLER"]),
    product.getColors
);

router.delete(
    "/deleteProduct/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.deleteProduct
);
router.post(
    "/deleteAllProduct",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.deleteAllProduct
);


//Store
router.get("/getStoreById/:id", store.getStoreById);
router.post(
    "/createStore",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    store.createStore
);
router.get("/getStore", isAuthenticated(["USER", "ADMIN", "SELLER"]), store.getStore);
router.post(
    "/updateStore",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    store.updateStore
);

router.delete(
    "/deleteStore/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    store.deleteStore
);
router.post(
    "/deleteAllStore",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    store.deleteAllStore
);

/// setting
router.post("/createsetting", setting.createSetting);
router.get("/getsetting", setting.getSetting);
router.post(
    "/updatesetting",
    setting.updateSetting)


// product request
router.post(
    "/createProductRquest",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.requestProduct
);

router.get(
    "/getProductRquest",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.getrequestProduct
);

router.get(
    "/productsearch",
    product.productSearch
);

router.post(
    "/updateProductRequest/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.updaterequestProduct
);

router.get(
    "/getProductRequest/:id",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.getrequestProductbyid
);

router.get(
    "/getProductRequestbyUser",
    isAuthenticated(["USER", "ADMIN", "SELLER"]),
    product.getrequestProductbyuser
);

//Strips
router.post("/poststripe", isAuthenticated(["USER", "ADMIN", "SELLER"]), stripe.poststripe);

module.exports = router;
