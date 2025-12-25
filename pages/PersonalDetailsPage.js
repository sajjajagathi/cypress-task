/**
 * Page Object Model for Personal Details Page
 * Contains all selectors and methods for interacting with the Personal Details form
 */
class PersonalDetailsPage {
  // Common selectors
  get pageTitle() {
    return cy.contains('Personal Details (Ramya Kancharla)', { timeout: 20000 });
  }

  get saveButton() {
    return cy.contains('button', 'Save', { timeout: 20000 });
  }

  // Helper method to get field by label
  getFieldByLabel(labelText) {
    return cy.contains('label.label-header-edit', labelText, { timeout: 30000 })
      .closest('.field-container');
  }

  // Helper method to select dropdown option
  selectDropdownOption(labelText, optionText) {
    this.getFieldByLabel(labelText).as('field');
    cy.get('@field')
      .find('[role="combobox"]')
      .should('exist')
      .as('dropdown');
    cy.get('@field')
      .find('[aria-label="dropdown trigger"]')
      .click();
    cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 30000 })
      .should('have.length.at.least', 1)
      .first()
      .should('be.visible')
      .within(() => {
        cy.contains(optionText)
          .scrollIntoView()
          .click();
      });
    cy.get('@dropdown')
      .should('contain.text', optionText);
  }

  // Helper method to set toggle button
  setToggleButton(labelText, value) {
    this.getFieldByLabel(labelText)
      .find('.boolean-toggle-wrapper button[aria-label="' + value + '"]')
      .scrollIntoView()
      .should('be.visible')
      .click({ force: true });
    cy.wait(500);
    this.getFieldByLabel(labelText)
      .find('.boolean-toggle-wrapper button[aria-label="' + value + '"]')
      .should('have.class', 'active');
  }

  // Helper method to expand accordion
  expandAccordion(accordionTitle) {
    cy.contains('h4', accordionTitle, { timeout: 30000 })
      .closest('.p-accordion-header')
      .find('a.p-accordion-header-link')
      .then(($link) => {
        const isExpanded = $link.attr('aria-expanded') === 'true';
        if (!isExpanded) {
          cy.wrap($link).click();
        }
      });
    cy.contains('h4', accordionTitle)
      .closest('.p-accordion-header')
      .find('a.p-accordion-header-link')
      .should('have.attr', 'aria-expanded', 'true');
    cy.get('.p-accordion-content', { timeout: 30000 })
      .should('be.visible')
      .and('have.css', 'visibility', 'visible');
  }

  // Helper method to fill input field
  fillInputField(labelText, value) {
    this.getFieldByLabel(labelText)
      .find('input.p-inputtext, input[type="text"], textarea')
      .should('exist')
      .clear()
      .type(value);
  }

  // Helper method to fill date field
  fillDateField(labelText, dateValue) {
    this.getFieldByLabel(labelText)
      .find('input[role="combobox"], input.p-inputtext')
      .should('exist')
      .clear()
      .type(dateValue, { delay: 0 });
  }

  // Helper method to fill phone number
  fillPhoneNumber(labelText, phoneNumber, countryName = 'India') {
    cy.selectPhoneCountry(labelText, countryName);
    this.getFieldByLabel(labelText)
      .find('input[type="tel"], .iti__tel-input')
      .should('exist')
      .clear()
      .type(phoneNumber);
  }

  // Helper method to fill address fields within an accordion
  fillAddressFields(accordionTitle, addressData) {
    this.expandAccordion(accordionTitle);
    
    if (addressData.postcode) {
      cy.contains('h4', accordionTitle)
        .closest('.p-accordion-tab')
        .find('.p-accordion-content')
        .contains('label.label-header-edit', 'Postcode', { timeout: 30000 })
        .should('exist')
        .closest('.field-container')
        .find('input.p-autocomplete-input, input[role="combobox"]')
        .first()
        .clear()
        .type(addressData.postcode);
    }

    if (addressData.addressLine1) {
      cy.contains('h4', accordionTitle)
        .closest('.p-accordion-tab')
        .find('.p-accordion-content')
        .contains('label.label-header-edit', 'Address line 1', { timeout: 30000 })
        .should('exist')
        .closest('.field-container')
        .find('input.p-inputtext')
        .first()
        .clear()
        .type(addressData.addressLine1);
    }

    if (addressData.addressLine2) {
      cy.contains('h4', accordionTitle)
        .closest('.p-accordion-tab')
        .find('.p-accordion-content')
        .contains('label.label-header-edit', 'Address line 2', { timeout: 30000 })
        .should('exist')
        .closest('.field-container')
        .find('input.p-inputtext')
        .first()
        .clear()
        .type(addressData.addressLine2);
    }

    if (addressData.addressLine3) {
      cy.contains('h4', accordionTitle)
        .closest('.p-accordion-tab')
        .find('.p-accordion-content')
        .contains('label.label-header-edit', 'Address line 3', { timeout: 30000 })
        .should('exist')
        .closest('.field-container')
        .find('input.p-inputtext')
        .first()
        .clear()
        .type(addressData.addressLine3);
    }

    if (addressData.city) {
      cy.contains('h4', accordionTitle)
        .closest('.p-accordion-tab')
        .find('.p-accordion-content')
        .contains('label.label-header-edit', 'City', { timeout: 30000 })
        .should('exist')
        .closest('.field-container')
        .find('input.p-inputtext')
        .first()
        .clear()
        .type(addressData.city);
    }

    if (addressData.country) {
      cy.contains('h4', accordionTitle)
        .closest('.p-accordion-tab')
        .find('.p-accordion-content')
        .contains('label.label-header-edit', 'Country', { timeout: 30000 })
        .should('exist')
        .closest('.field-container')
        .as('countryField');
      cy.get('@countryField')
        .find('[aria-label="dropdown trigger"]')
        .click();
      cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 30000 })
        .should('have.length.at.least', 1)
        .first()
        .should('be.visible')
        .within(() => {
          cy.contains(addressData.country)
            .scrollIntoView()
            .click();
        });
    }

    if (addressData.dateMovedToAddress) {
      cy.contains('h4', accordionTitle)
        .closest('.p-accordion-tab')
        .find('.p-accordion-content')
        .contains('label.label-header-edit', 'Date moved to address', { timeout: 30000 })
        .should('exist')
        .closest('.field-container')
        .find('input[role="combobox"], input.p-inputtext')
        .first()
        .clear()
        .type(addressData.dateMovedToAddress, { delay: 0 });
    }

    if (addressData.whoOwnedProperty) {
      cy.contains('h4', accordionTitle)
        .closest('.p-accordion-tab')
        .find('.p-accordion-content')
        .contains('label.label-header-edit', 'Who owned this property ?', { timeout: 30000 })
        .should('exist')
        .closest('.field-container')
        .find('input.p-inputtext')
        .first()
        .clear()
        .type(addressData.whoOwnedProperty);
    }
  }

  // Helper method to set marketing preferences
  setMarketingPreference(labelText, value = 'Yes') {
    cy.contains('h4', 'Marketing Preferences')
      .closest('.p-accordion-tab')
      .find('.p-accordion-content')
      .contains('label.label-header-edit', labelText, { timeout: 30000 })
      .should('exist')
      .closest('.field-container')
      .as('marketingField');
    // Click the requested toggle option (Yes/No) for the given marketing field
    cy.get('@marketingField')
      .find('.boolean-toggle-wrapper button[aria-label="' + value + '"]')
      .scrollIntoView()
      .click({ force: true });

    // Verify the chosen option is active
    cy.get('@marketingField')
      .find('.boolean-toggle-wrapper button[aria-label="' + value + '"]')
      .should('have.class', 'active');
  }
}

module.exports = PersonalDetailsPage;

