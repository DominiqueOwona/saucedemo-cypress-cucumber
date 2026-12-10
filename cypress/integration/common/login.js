import { When, Then } from "cypress-cucumber-preprocessor/steps";
import { loginWithUI, loginWithCredentials, logoutWithUI, checkErrorMessage } from "../../fixtures/authorization/login";

When(`I login as a {string} user`, (user) => {
  loginWithUI(user);
});

When(`I login with username {string} and password {string}`, (username, password) => {
  loginWithCredentials(username, password);
});

When(`I log out`, () => {
  logoutWithUI();
});

Then(`I see the error message {string}`, (message) => {
  checkErrorMessage(message);
});
