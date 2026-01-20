const createLookup = require("./lookup.js");

test.todo("creates a country currency code lookup for multiple codes");

/*

Create a lookup object of key value pairs from an array of code pairs

Acceptance Criteria:

Given
 - An array of arrays representing country code and currency code pairs
   e.g. [['US', 'USD'], ['CA', 'CAD']]

When
 - createLookup function is called with the country-currency array as an argument

Then
 - It should return an object where:
 - The keys are the country codes
 - The values are the corresponding currency codes

Example
Given: [['US', 'USD'], ['CA', 'CAD']]

When
createLookup(countryCurrencyPairs) is called

Then
It should return:
 {
   'US': 'USD',
   'CA': 'CAD'
 }
*/
test("creates a country currency code lookup for multiple codes", () => {
  const countryCurrencyPairs = [
    ["US", "USD"],
    ["CA", "CAD"],
    ["GB", "GBP"],
    ["EU", "EUR"],
  ];

  const lookup = createLookup(countryCurrencyPairs);

  expect(lookup["US"]).toBe("USD");
  expect(lookup["CA"]).toBe("CAD");
  expect(lookup["GB"]).toBe("GBP");
  expect(lookup["EU"]).toBe("EUR");
});

test.todo("creates an empty lookup when given an empty array");

// Create a lookup object of key value pairs from an array of code pairs
test("creates an empty lookup when given an empty array", () => {
  const countryCurrencyPairs = [];

  const lookup = createLookup(countryCurrencyPairs);

  expect(lookup).toEqual({});
});