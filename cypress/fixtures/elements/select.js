import { getCurrentPage } from "../pages/page";

export const selectValue = (selectName, value) => {
  cy.log("Selecting " + value + " in " + selectName);
  const locator = getCurrentPage().selects[selectName];
  cy.get(locator.CSS).should("be.enabled").select(value);
};
