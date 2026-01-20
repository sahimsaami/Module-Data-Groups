function createLookup(countryCurrencyPairs) {
  const lookup = {};

  for (const [country, currency] of countryCurrencyPairs) {
    lookup[country] = currency;
  }

  return lookup;
}

module.exports = createLookup;

// The function createLookup takes an array of country-currency pairs and returns an object where each country code is mapped to its corresponding currency code.
