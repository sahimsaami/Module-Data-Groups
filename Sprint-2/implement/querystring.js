function parseQueryString(queryString) {
  const queryParams = {};
  if (!queryString) {
    return queryParams;
  }

  const keyValuePairs = queryString.split("&");

  for (const pair of keyValuePairs) {
    const [key, ...rest] = pair.split("=");
    const value = rest.join("="); // Handle cases where '=' is in the value
    queryParams[key] = value; 
  }

  return queryParams;
}

module.exports = parseQueryString;
