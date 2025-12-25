/**
 * Personal Details Form Test Suite
 * Uses Page Object Model pattern for better maintainability
 */
const PersonalDetailsPage = require('../../pages/PersonalDetailsPage');

describe('Personal Details form for Application 00181412', () => {
  let personalDetailsPage;

  // With testIsolation disabled, we can run the full flow once
  // and keep the same page for all tests in this spec.
  before(() => {
    cy.openRamyaPersonalDetails('00181412');
    personalDetailsPage = new PersonalDetailsPage();
  });

  it('opens Personal Details page successfully', () => {
    personalDetailsPage.pageTitle.should('be.visible');
    personalDetailsPage.saveButton.should('be.visible');
  });

  it('validates Title dropdown', () => {
    personalDetailsPage.getFieldByLabel('Title').as('titleField');
    cy.get('@titleField')
      .find('[role="combobox"]')
      .as('titleDropdown');
    cy.get('@titleDropdown')
      .should('exist')
      .and('have.attr', 'aria-required', 'true');
    cy.get('@titleField')
      .find('[aria-label="dropdown trigger"]')
      .click();
    cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 20000 })
      .should('be.visible')
      .within(() => {
        cy.contains('Miss').should('exist');
      });
    cy.contains('.p-dropdown-item', 'Miss').click();
    cy.get('@titleDropdown').should('contain.text', 'Miss');
  });

  it('validates First and Middle Name(s) field', () => {
    personalDetailsPage.getFieldByLabel('First and Middle Name(s)').as('firstMidField');
    cy.get('@firstMidField')
      .find('input, textarea')
      .should('exist')
      .as('firstMidInput');
    cy.get('@firstMidInput')
      .clear()
      .type('A'.repeat(50), { delay: 0 });
    cy.get('@firstMidInput').blur();
    cy.wait(500);
    cy.get('@firstMidField')
      .find('.p-error')
      .should('contain.text', 'You have exceeded the maximum length of characters.');
    cy.get('@firstMidInput')
      .clear()
      .type('Ramya')
      .should('have.value', 'Ramya');
  });

  it('validates Last Name field', () => {
    personalDetailsPage.getFieldByLabel('Last Name').as('lastNameField');
    cy.get('@lastNameField')
      .find('input.p-inputtext')
      .should('exist')
      .as('lastNameInput');
    cy.get('@lastNameInput').clear();
    cy.get('@lastNameInput').blur();
    cy.wait(500);
    cy.get('@lastNameField')
      .find('.p-error')
      .should('contain.text', 'This field is required.');
    cy.get('@lastNameInput')
      .clear()
      .type('kancharla')
      .should('have.value', 'kancharla');
  });

  it('validates Alias/Maiden name (if applicable) field', () => {
    personalDetailsPage.fillInputField('Alias/Maiden name (if applicable)', 'chowdary');
    personalDetailsPage.getFieldByLabel('Alias/Maiden name (if applicable)')
      .find('input.p-inputtext')
      .should('have.value', 'chowdary');
  });

  it('validates Gender dropdown', () => {
    personalDetailsPage.selectDropdownOption('Gender', 'Female');
  });

  it('validates Date of Birth field', () => {
    personalDetailsPage.getFieldByLabel('Date of Birth').as('dobField');
    cy.get('@dobField')
      .find('input.p-inputtext')
      .should('exist')
      .as('dobInput');
    cy.get('@dobInput').should('have.attr', 'aria-required', 'true');
    const dob = '25/10/2025';
    cy.get('@dobInput')
      .clear()
      .type(dob, { delay: 0 })
      .should('have.value', dob);
    cy.get('@dobField')
      .find('button.p-datepicker-trigger')
      .click();
    cy.get('.p-datepicker', { timeout: 20000 }).should('be.visible');
  });

  it('validates Marital Status dropdown', () => {
    personalDetailsPage.selectDropdownOption('Marital Status', 'Single');
  });

  it('validates Nationality dropdown', () => {
    personalDetailsPage.selectDropdownOption('Nationality', 'India');
  });

  it('validates Tax Payer dropdown', () => {
    personalDetailsPage.selectDropdownOption('Tax Payer', 'Not a UK Taxpayer');
  });

  it('validates Country of Tax Residence for the Applicant dropdown', () => {
    personalDetailsPage.selectDropdownOption('Country of Tax Residence for the Applicant', 'India');
  });

  it('validates Email address field', () => {
    const emailField = personalDetailsPage.getFieldByLabel('Email address');
    emailField.find('input[type="email"]').should('exist').as('emailInput');
    cy.get('@emailInput').should('have.attr', 'required');
    const email = 'ramyakancharla@gmail.com';
    cy.get('@emailInput')
      .clear()
      .type(email)
      .should('have.value', email);
  });

  it('validates Home Phone Number field (select India)', () => {
    personalDetailsPage.fillPhoneNumber('Home Phone Number', '9392629605', 'India');
    personalDetailsPage.getFieldByLabel('Home Phone Number')
      .find('input[type="tel"], .iti__tel-input')
      .should('have.value', '9392629605');
  });

  it('validates Mobile Phone Number field (select India)', () => {
    personalDetailsPage.fillPhoneNumber('Mobile Phone Number', '8106442626', 'India');
    personalDetailsPage.getFieldByLabel('Mobile Phone Number')
      .find('input[type="tel"], .iti__tel-input')
      .should('have.value', '8106442626');
  });

  it('validates Relationship to other applicant field', () => {
    personalDetailsPage.getFieldByLabel('Relationship to other applicant').as('relationshipField');
    cy.get('@relationshipField')
      .find('input.p-inputtext')
      .should('exist')
      .as('relationshipInput');
    cy.get('@relationshipInput').clear();
    cy.get('@relationshipInput').blur();
    cy.wait(500);
    cy.get('@relationshipField')
      .find('.p-error')
      .should('contain.text', 'This field is required.');
    cy.get('@relationshipInput')
      .type('relative')
      .should('have.value', 'relative');
    cy.get('@relationshipField').find('.p-error').should('not.exist');
  });

  it('validates Country of residence dropdown', () => {
    personalDetailsPage.selectDropdownOption('Country of residence', 'India');
  });

  it('shows correct fields when applicant is a UK resident', () => {
    personalDetailsPage.setToggleButton('Are you a UK resident?', 'Yes');
    cy.contains('label.label-header-edit', 'Time resided in the UK (in Months)', { timeout: 30000 })
      .should('be.visible');
    cy.contains('label.label-header-edit', 'Do you have a UK passport?', { timeout: 30000 })
      .should('be.visible');
  });

  it('shows correct fields when applicant is NOT a UK resident', () => {
    personalDetailsPage.setToggleButton('Are you a UK resident?', 'No');
    cy.contains('label.label-header-edit', 'Time resided in the UK (in Months)')
      .should('not.exist');
    personalDetailsPage.getFieldByLabel('Does the applicant have a vulnerability the Bank needs to be made aware of to help manage the application?')
      .should('exist');
  });

  it('shows profession list when applicant does NOT have a UK passport', () => {
    personalDetailsPage.setToggleButton('Are you a UK resident?', 'Yes');
    personalDetailsPage.setToggleButton('Do you have a UK passport?', 'No');
    cy.contains('label.label-header-edit', /Do you belong to any of the profession in the below list/i, { timeout: 30000 })
      .should('be.visible')
      .closest('.field-container')
      .as('professionField');
    cy.get('@professionField')
      .find('.p-error')
      .should('contain.text', 'This field is required.');
    personalDetailsPage.selectDropdownOption('Do you belong to any of the profession in the below list:', 'None of the above');
  });

  it('validates Employment status dropdown', () => {
    personalDetailsPage.selectDropdownOption('Employment status', 'Employed');
  });

  it('validates Linked Jurisdictions accordion and toggle', () => {
    personalDetailsPage.expandAccordion('Linked Jurisdictions');
    personalDetailsPage.setToggleButton('Linked Jurisdictions', 'Yes');
    cy.contains('label.label-header-edit', 'What jurisdiction is the applicant linked to?', { timeout: 30000 })
      .should('be.visible');
    personalDetailsPage.selectDropdownOption('What jurisdiction is the applicant linked to?', 'India');
    cy.contains('label.label-header-edit', 'Please provide details', { timeout: 30000 })
      .should('be.visible');
    personalDetailsPage.fillInputField('Please provide details', 'Linked to India jurisdiction for business purposes');
  });

  it('validates Dependants accordion and number input', () => {
    personalDetailsPage.expandAccordion('Dependants');
    const dependantsField = personalDetailsPage.getFieldByLabel('Do you have any dependants');
    dependantsField.find('input[role="spinbutton"], input.p-inputnumber-input')
      .should('exist')
      .clear()
      .type('1')
      .should('have.value', '1');
    cy.wait(1000);
    cy.contains('label.label-header-edit', 'Age Dependant 1', { timeout: 30000 })
      .should('be.visible');
    const ageDependant1Field = personalDetailsPage.getFieldByLabel('Age Dependant 1');
    ageDependant1Field.find('input[role="spinbutton"], input.p-inputnumber-input')
      .should('exist')
      .clear()
      .type('30')
      .should('have.value', '30');
  });

  it('validates Current Address accordion and fields', () => {
    personalDetailsPage.expandAccordion('Current Address');
    
    const currentAddressData = {
      postcode: 'SW1A 1AA',
      addressLine1: '123 Main Street',
      addressLine2: 'Apartment 4B',
      addressLine3: 'Building A',
      city: 'London',
      country: 'United Kingdom',
      dateMovedToAddress: '01/01/2024'
    };

    personalDetailsPage.fillAddressFields('Current Address', currentAddressData);

    // Wait for Previous Address 1 to appear
    cy.wait(1000);
    cy.get('body').then(($body) => {
      if ($body.find('h4[id="Previous Address 1"]').length > 0) {
        personalDetailsPage.expandAccordion('Previous Address 1');
        cy.wait(500);

        const previousAddress1Data = {
          postcode: 'SW1A 1AA',
          addressLine1: '456 Previous Street',
          addressLine2: 'Suite 2A',
          addressLine3: 'Building B',
          city: 'London',
          country: 'United Kingdom',
          dateMovedToAddress: '13/09/2023',
          whoOwnedProperty: 'Self'
        };

        personalDetailsPage.fillAddressFields('Previous Address 1', previousAddress1Data);

        // Wait for Previous Address 2 to appear
        cy.wait(1000);
        cy.contains('h4', 'Previous Address 2', { timeout: 30000 })
          .should('exist')
          .closest('.p-accordion-header')
          .find('a.p-accordion-header-link')
          .should('have.attr', 'aria-expanded', 'true');

        cy.contains('h4', 'Previous Address 2')
          .closest('.p-accordion-tab')
          .find('.p-accordion-content')
          .should('be.visible')
          .and('have.css', 'visibility', 'visible');

        cy.wait(500);

        const previousAddress2Data = {
          postcode: 'SW1A 1AA',
          addressLine1: '789 Old Street',
          addressLine2: 'Unit 5C',
          addressLine3: 'Block C',
          city: 'Manchester',
          country: 'United Kingdom',
          dateMovedToAddress: '01/01/2024',
          whoOwnedProperty: 'Rented'
        };

        personalDetailsPage.fillAddressFields('Previous Address 2', previousAddress2Data);
      }
    });

    personalDetailsPage.selectDropdownOption('Residential status', 'Owner with mortgage / Purchase plan');
    personalDetailsPage.setToggleButton('Is this your correspondence address?', 'No');

    // Wait for Correspondence Address accordion
    cy.contains('h4', 'Correspondence Address', { timeout: 30000 })
      .should('exist')
      .closest('.p-accordion-header')
      .find('a.p-accordion-header-link')
      .should('have.attr', 'aria-expanded', 'true');

    cy.contains('h4', 'Correspondence Address')
      .closest('.p-accordion-tab')
      .find('.p-accordion-content')
      .should('be.visible')
      .and('have.css', 'visibility', 'visible');

    cy.wait(500);

    const correspondenceAddressData = {
      postcode: 'SW1A 1AA',
      addressLine1: '123 Correspondence Street',
      addressLine2: 'Suite 5A',
      addressLine3: 'Building C',
      city: 'London',
      country: 'United Kingdom'
    };

    personalDetailsPage.fillAddressFields('Correspondence Address', correspondenceAddressData);
  });

  it('validates Marketing Preferences accordion and toggles', () => {
    personalDetailsPage.expandAccordion('Marketing Preferences');

    // Set all four marketing preference toggles to Yes
    cy.contains('h4', 'Marketing Preferences')
      .closest('.p-accordion-tab')
      .find('.p-accordion-content')
      .contains('label.label-header-edit', 'Email', { timeout: 30000 })
      .should('exist')
      .closest('.field-container')
      .as('emailField');

    cy.get('@emailField')
      .find('.boolean-toggle-wrapper button[aria-label="Yes"]')
      .should('exist')
      .click({ force: true });

    cy.wait(500);
    cy.get('@emailField')
      .find('.boolean-toggle-wrapper button[aria-label="Yes"]')
      .should('have.class', 'active');

    cy.contains('h4', 'Marketing Preferences')
      .closest('.p-accordion-tab')
      .find('.p-accordion-content')
      .contains('label.label-header-edit', 'Post', { timeout: 30000 })
      .should('exist')
      .closest('.field-container')
      .as('postField');

    cy.get('@postField')
      .find('.boolean-toggle-wrapper button[aria-label="Yes"]')
      .should('exist')
      .click({ force: true });

    cy.wait(500);
    cy.get('@postField')
      .find('.boolean-toggle-wrapper button[aria-label="Yes"]')
      .should('have.class', 'active');

    cy.contains('h4', 'Marketing Preferences')
      .closest('.p-accordion-tab')
      .find('.p-accordion-content')
      .contains('label.label-header-edit', 'Telephone', { timeout: 30000 })
      .should('exist')
      .closest('.field-container')
      .as('telephoneField');

    cy.get('@telephoneField')
      .find('.boolean-toggle-wrapper button[aria-label="Yes"]')
      .should('exist')
      .click({ force: true });

    cy.wait(500);
    cy.get('@telephoneField')
      .find('.boolean-toggle-wrapper button[aria-label="Yes"]')
      .should('have.class', 'active');

    cy.contains('h4', 'Marketing Preferences')
      .closest('.p-accordion-tab')
      .find('.p-accordion-content')
      .contains('label.label-header-edit', 'Text Message', { timeout: 30000 })
      .should('exist')
      .closest('.field-container')
      .as('textMessageField');

    cy.get('@textMessageField')
      .find('.boolean-toggle-wrapper button[aria-label="Yes"]')
      .should('exist')
      .click({ force: true });

    cy.wait(500);
    cy.get('@textMessageField')
      .find('.boolean-toggle-wrapper button[aria-label="Yes"]')
      .should('have.class', 'active');
  });

});

