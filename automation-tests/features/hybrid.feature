@hybrid
Feature: Hybrid application smoke
  Scenario: Switch to a webview
    Given I switch to the application webview
    Then the configured webview element is visible
