Feature: Product sorting
  The product list can be sorted by name and by price. The test checks the real order of the list,
  not only the selected option.

  Background:
    Given I navigate to the page: "Home"
    When I login as a "Standard" user
    Then I see text "Products" on the page

  Scenario Outline: Products are sorted by <criterion> in <order> order
    When I sort the products by "<option>"
    Then the product <criterion>s are sorted in "<order>" order

    Examples:
      | option | criterion | order      |
      | az     | name      | ascending  |
      | za     | name      | descending |
      | lohi   | price     | ascending  |
      | hilo   | price     | descending |
