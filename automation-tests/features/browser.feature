@smoke @regression @web
Feature: Mobile browser smoke
  Scenario: Open example website
    Given I open the example website
    Then the page heading is Example Domain
