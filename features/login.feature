@auth
Feature: User authentication
  As a returning shopper
  I want to sign in to my account
  So that I can access my saved cart and orders

  Background:
    Given I am on the login page

  @smoke
  Scenario: Successful login with valid credentials
    When I sign in with valid credentials
    Then I should land on the account dashboard
    And I should see a greeting with my name

  Scenario: Rejected login with an incorrect password
    When I sign in with email "shopper@shopcart.test" and password "wrong-pass"
    Then I should see an error message "Invalid email or password"
    And I should remain on the login page
