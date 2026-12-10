import { When, Then } from "cypress-cucumber-preprocessor/steps";
import { addProductToCart, openCart, removeProductFromCart, checkCartBadge, checkProductInCart, checkCartIsEmpty } from "../../fixtures/shop/cart";

When(`I add the product {string} to the cart`, (product) => {
  addProductToCart(product);
});

When(`I open the cart`, () => {
  openCart();
});

When(`I remove the product {string} from the cart`, (product) => {
  removeProductFromCart(product);
});

Then(`the cart badge shows {string}`, (count) => {
  checkCartBadge(count);
});

Then(`the cart contains the product {string} with price {string}`, (product, price) => {
  checkProductInCart(product, price);
});

Then(`the cart is empty`, () => {
  checkCartIsEmpty();
});
