Feature: Shopping cart
  A logged-in user can put products into the cart and remove them again.

  Background:
    Given I navigate to the page: "Home"
    When I login as a "Standard" user
    Then I see text "Products" on the page

  Scenario: Two products are shown in the cart with name and price
    When I add the product "Sauce Labs Fleece Jacket" to the cart
    And I add the product "Sauce Labs Bike Light" to the cart
    Then the cart badge shows "2"
    When I open the cart
    Then the cart contains the product "Sauce Labs Fleece Jacket" with price "$49.99"
    And the cart contains the product "Sauce Labs Bike Light" with price "$9.99"

  Scenario: A product can be removed from the cart
    When I add the product "Sauce Labs Backpack" to the cart
    And I open the cart
    And I remove the product "Sauce Labs Backpack" from the cart
    Then the cart is empty
