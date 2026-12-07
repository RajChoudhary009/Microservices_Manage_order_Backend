const axios = require('axios');

//  Common function to call another service over REST
async function getFromService(baseUrl, path, serviceName) {
  try {
    const response = await axios.get(`${baseUrl}${path}`, { timeout: 3000 });
    return response.data.data;
  } catch (err) {
    const error = new Error();
    if (err.response && err.response.status === 404) {
      error.status = 404;
      error.message = `${serviceName} not found`;
    } else {
      error.status = 503;
      error.message = `${serviceName} Service is currently unavailable`;
    }
    throw error;
  }
}

module.exports = { getFromService };
