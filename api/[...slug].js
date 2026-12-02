const handleEzoneApi = require('./ezone-api');

module.exports = async function catchAllApiHandler(req, res) {
  return handleEzoneApi(req, res);
};
