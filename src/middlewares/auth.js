const adminAuth = (req, res, next) => {
  console.log("Admin auth middleware");
  const isAdminAuthrization = token === "xyz";
  if (!isAdminAuthrization) {
    res.status(401).send("Admin auth successful");
  } else {
    next();
  }
};

module.exports = { adminAuth };