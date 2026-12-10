import userData from "./userData.json";
import { clickButton } from "../elements/button.js";
import { enterIntoField } from "../elements/field.js";
import { getCurrentPage } from "../pages/page.js";

export const loginWithUI = (user) => {
  cy.log("Logging in as user: " + user);
  loginWithCredentials(userData[user].Username, userData[user].Password);
};

export const loginWithCredentials = (username, password) => {
  enterIntoField("Username", username);
  enterIntoField("Password", password);
  clickButton("Login");
};

export const logoutWithUI = () => {
  cy.log("Logging out");
  clickButton("Menu");
  clickButton("Logout");
};

export const checkErrorMessage = (message) => {
  const locator = getCurrentPage().selects.ErrorMessage;
  cy.get(locator.CSS).should("be.visible").and("contain", message);
};
