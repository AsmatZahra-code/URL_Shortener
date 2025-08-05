const { getUser } = require("../service/auth");

function checkForAuthentication(req,res,next){
  const tokenCookie = req.cookies?.token;
  req.user=null;
  if(!tokenCookie){
    return next();
  }
  const token=tokenCookie;
  const user = getUser(token);
  req.user = user; // Attach user to request object
  return next(); // Proceed to the next middleware or route handler
}

function restrictTo(roles=[]){
return function(req,res,next){
if(!req.user){
  return res.redirect("/login");
}

if(!roles.includes(req.user.role)){
  return res.end("unAuthorized");
}

return next(); // Proceed to the next middleware or route handler
}
}



module.exports = {
  restrictTo,
  checkForAuthentication,
};
