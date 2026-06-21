@api
Feature: Products API
  As a client application
  I want to query the products endpoint
  So that I can render the catalog

  Scenario: Listing all products returns a non-empty collection
    When I request GET "/api/products"
    Then the response status should be 200
    And the response body should be a non-empty list
    And each product should have an "id" and a "price"

  Scenario: Fetching a single product by id returns its details
    When I request GET "/api/products/sku-aero-01"
    Then the response status should be 200
    And the product name should be "Aero Running Shoes"

  Scenario: Fetching an unknown product returns 404
    When I request GET "/api/products/does-not-exist"
    Then the response status should be 404
    And the response body should contain message "Product not found"
