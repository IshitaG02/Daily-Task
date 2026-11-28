
function authorizeRoles(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Forbidden. You do not have permission.",
      });
    }

    next();
  };
}

function checkGardenOwnership(req, res, next) {
  const requestedGardenOwnerId = req.params.ownerId;

  // Admin can access any garden
  if (req.user.role === "admin") {
    return next();
  }

  // Users can access only their own garden
  if (req.user.id !== requestedGardenOwnerId) {
    return res.status(403).json({
      message: "You can only access your own garden.",
    });
  }

  next();
}

module.exports = {
  authorizeRoles,
  checkGardenOwnership,
};
