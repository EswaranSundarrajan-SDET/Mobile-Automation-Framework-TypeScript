@native
Feature: Native application smoke
  Scenario: Native application is visible
    Given I switch to the native application
    Then the configured native element is visible
