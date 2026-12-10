Feature: Authentication
  Users can log in and out of Swag Labs. Invalid or locked accounts see a clear error message.

  Background:
    Given I navigate to the page: "Home"
    Then I see text "Swag Labs" on the page

  Scenario: Standard user can log in and log out
    When I login as a "Standard" user
    Then I see text "Products" on the page
    When I log out
    Then I see text "Swag Labs" on the page

  Scenario Outline: Login is refused with an error message (<case>)
    When I login with username "<username>" and password "<password>"
    Then I see the error message "<errorMessage>"

    Examples:
      | case             | username        | password      | errorMessage                                                              |
      | locked user      | locked_out_user | secret_sauce  | Sorry, this user has been locked out.                                     |
      | wrong password   | standard_user   | wrong_secret  | Username and password do not match any user in this service              |
      | empty username   |                 | secret_sauce  | Username is required                                                      |
      | empty password   | standard_user   |               | Password is required                                                      |
