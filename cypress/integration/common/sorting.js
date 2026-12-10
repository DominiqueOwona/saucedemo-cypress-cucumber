import { When, Then } from "cypress-cucumber-preprocessor/steps";
import { sortProductsBy, checkNamesSorted, checkPricesSorted } from "../../fixtures/shop/sorting";

When(`I sort the products by {string}`, (option) => {
  sortProductsBy(option);
});

Then(`the product names are sorted in {string} order`, (order) => {
  checkNamesSorted(order);
});

Then(`the product prices are sorted in {string} order`, (order) => {
  checkPricesSorted(order);
});
