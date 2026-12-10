import { getCurrentPage } from "../pages/page";

export const clickButton = (buttonName) => {
  cy.log("Clicking button " + buttonName);
  const locator = getCurrentPage().buttons[buttonName];
  cy.get(locator.CSS).should("be.visible").and("not.be.disabled").click();
};
