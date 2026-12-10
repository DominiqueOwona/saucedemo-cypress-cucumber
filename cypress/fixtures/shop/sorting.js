import { selectValue } from "../elements/select.js";
import { getCurrentPage } from "../pages/page.js";

const sel = (name) => getCurrentPage().selects[name].CSS;

export const sortProductsBy = (option) => {
  cy.log("Sorting products by: " + option);
  selectValue("SortContainer", option);
  cy.get(sel("SortContainer")).should("have.value", option);
};

// Reads the list as displayed and compares it with a sorted copy of itself.
const checkSorted = (selector, toValue, compare, order) => {
  cy.get(selector).should("have.length.greaterThan", 1).then(($items) => {
    const actual = [...$items].map((el) => toValue(el.innerText.trim()));
    const expected = [...actual].sort(compare);
    if (order === "descending") expected.reverse();
    expect(actual, `products in ${order} order`).to.deep.equal(expected);
  });
};

export const checkNamesSorted = (order) => {
  checkSorted(sel("ItemName"), (t) => t, (a, b) => a.localeCompare(b), order);
};

export const checkPricesSorted = (order) => {
  checkSorted(sel("ItemPrice"), (t) => parseFloat(t.replace("$", "")), (a, b) => a - b, order);
};
