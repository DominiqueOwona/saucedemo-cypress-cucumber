import { clickButton } from "../elements/button.js";
import { getCurrentPage } from "../pages/page.js";

const sel = (name) => getCurrentPage().selects[name].CSS;

// The product is found by its visible name, so the test does not depend on internal ids.
export const addProductToCart = (product) => {
  cy.log("Adding product to cart: " + product);
  cy.contains(sel("InventoryItem"), product).find("button").should("contain", "Add to cart").click();
};

export const openCart = () => {
  clickButton("CartIcon");
  cy.location("pathname").should("eq", "/cart.html");
};

export const removeProductFromCart = (product) => {
  cy.log("Removing product from cart: " + product);
  cy.contains(sel("CartItem"), product).find("button").should("contain", "Remove").click();
};

export const checkCartBadge = (count) => {
  cy.get(sel("CartBadge")).should("have.text", count);
};

export const checkProductInCart = (product, price) => {
  cy.contains(sel("CartItem"), product).within(() => {
    cy.get(sel("ItemName")).should("have.text", product);
    cy.get(sel("ItemPrice")).should("have.text", price);
  });
};

export const checkCartIsEmpty = () => {
  cy.get(sel("CartItem")).should("not.exist");
  cy.get(sel("CartBadge")).should("not.exist");
};
