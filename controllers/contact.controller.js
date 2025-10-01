// Le Kim Ngan DC21V7N604

exports.create = (req, res) => {
  res.send({ handler: "createHandler" });
};

exports.findAll = (req, res) => {
  res.send({ handler: "findAllHandler" });
};

exports.findOne = (req, res) => {
  res.send({ handler: "findOneHandler" });
};

exports.update = (req, res) => {
  res.send({ handler: "updateHandler" });
};

exports.delete = (req, res) => {
  res.send({ handler: "deleteHandler" });
};

exports.deleteAll = (req, res) => {
  res.send({ handler: "deleteAllHandler" });
};

exports.findAllFavourite = (req, res) => {
  res.send({ handler: "findAllFavouriteHandler" });
};
