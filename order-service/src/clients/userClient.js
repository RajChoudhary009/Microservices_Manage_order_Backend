const { getFromService } = require('./httpClient');

// Get user details from User Service
function getUser(id) {
  return getFromService(process.env.USER_SERVICE_URL, `/users/${id}`, 'User');
}

module.exports = { getUser };
