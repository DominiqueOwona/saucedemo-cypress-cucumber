import { getCurrentPage } from "../pages/page";

// An empty value leaves the field empty (needed for the "required field" tests).
export const enterIntoField = (fieldName, text) => {
  cy.log("Entering into field " + fieldName);
  const locator = getCurrentPage().fields[fieldName];
  cy.get(locator.CSS).should("be.enabled").clear();
  if (text) {
    cy.get(locator.CSS).type(text, { log: false });
  }
};
