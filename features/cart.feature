@cart
Feature: Shopping cart
  As a shopper
  I want to add products to my cart
  So that I can purchase them at checkout

  Background:
    Given I am viewing the product catalog

  @smoke
  Scenario: Adding a single product updates the cart count
    When I add "Aero Running Shoes" to the cart
    Then the cart count should be 1

  Scenario: Adding multiple products accumulates the cart count
    When I add "Aero Running Shoes" to the cart
    And I add "Trail Backpack" to the cart
    Then the cart count should be 2
    And the cart page should list 2 items

  Scenario Outline: Cart count reflects the number of distinct products added
    When I add "<product>" to the cart
    Then the cart count should be 1

    Examples:
      | product             |
      | Aero Running Shoes  |
      | Trail Backpack      |
