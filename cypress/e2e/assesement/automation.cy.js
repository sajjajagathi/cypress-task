const PersonalDetailsPage = require('../../pages/PersonalDetailsPage');

describe('Personal Details form for Application 00181412', () => {
  let personalDetailsPage;

  // With testIsolation disabled, we can run the full flow once
  // and keep the same page for all tests in this spec.
  before(() => {
    cy.openRamyaPersonalDetails('00181412');
    personalDetailsPage = new PersonalDetailsPage();
  });

it('PD_TC_001–PD_TC_002: opens Personal Details page successfully', () => {
    cy.contains('Personal Details (Ramya Kancharla)', { timeout: 20000 })
      .should('be.visible');

    cy.contains('button', 'Save', { timeout: 20000 })
      .should('be.visible');
  });

it('PD_TC_003–PD_TC_007: validates Title dropdown', () => {
    cy.getFieldByLabel('Title').as('titleField');
    cy.get('@titleField').find('[role="combobox"]').as('titleDropdown');
    cy.get('@titleDropdown').should('exist').and('have.attr', 'aria-required', 'true');
    cy.get('@titleField').find('[aria-label="dropdown trigger"]').click();
    cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 20000 }).should('be.visible').within(() => {
        cy.contains('Miss').should('exist');
      });
    cy.contains('.p-dropdown-item', 'Miss').click();
    cy.get('@titleDropdown').should('contain.text', 'Miss');
  });

it('PD_TC_008–PD_TC_013: validates First and Middle Name(s) field', () => {
    cy.getFieldByLabel('First and Middle Name(s)').as('firstMidField');
    cy.get('@firstMidField').find('input, textarea').should('exist').as('firstMidInput');
    cy.get('@firstMidInput').clear().type('A'.repeat(50), { delay: 0 });
    cy.get('@firstMidField').find('.p-error').should('contain.text', 'You have exceeded the maximum length of characters.');
    cy.get('@firstMidInput').clear().type('Ramya').should('have.value', 'Ramya');
  });

it('PD_TC_014–PD_TC_018: validates Last Name field', () => {
    cy.getFieldByLabel('Last Name').as('lastNameField');
    cy.get('@lastNameField').find('input.p-inputtext').should('exist').as('lastNameInput');
    cy.get('@lastNameInput').clear();
    cy.get('@lastNameField').find('.p-error').should('contain.text', 'This field is required.');
    cy.get('@lastNameInput').clear().type('kancharla').should('have.value', 'kancharla');
  });

it('PD_TC_019–PD_TC_021: validates Alias/Maiden name (if applicable) field', () => {
    cy.getFieldByLabel('Alias/Maiden name (if applicable)').as('aliasField');

    cy.get('@aliasField').find('input.p-inputtext').should('exist').as('aliasInput');

    cy.get('@aliasInput').clear().type('chowdary').should('have.value', 'chowdary');
  });

it('PD_TC_022–PD_TC_026: validates Gender dropdown', () => {
    cy.selectDropdownOption('Gender', 'Female');
  });

it('PD_TC_027–PD_TC_032: validates Date of Birth field', () => {
    cy.getFieldByLabel('Date of Birth').as('dobField');
    cy.get('@dobField').find('input.p-inputtext').should('exist').as('dobInput');
    cy.get('@dobInput').should('have.attr', 'aria-required', 'true');
    const dob = '25/10/2025';
    cy.get('@dobInput').clear().type(dob, { delay: 0 }).should('have.value', dob);
    cy.get('@dobField').find('button.p-datepicker-trigger').click();
    cy.get('.p-datepicker', { timeout: 20000 }).should('be.visible');
  });

it('PD_TC_033–PD_TC_034: validates Marital Status dropdown', () => {
    cy.selectDropdownOption('Marital Status', 'Single');
  });

it('PD_TC_035–PD_TC_036: validates Nationality dropdown', () => {
    cy.selectDropdownOption('Nationality', 'India');
  });

it('PD_TC_037–PD_TC_038: validates Tax Payer dropdown', () => {
    cy.selectDropdownOption('Tax Payer', 'Not a UK Taxpayer');
  });

it('PD_TC_039: validates Country of Tax Residence for the Applicant dropdown', () => {
    cy.selectDropdownOption('Country of Tax Residence for the Applicant', 'India');
  });

it('PD_TC_040–PD_TC_045: validates Email address field', () => {
    cy.getFieldByLabel('Email address').as('emailField');
    cy.get('@emailField').find('input[type="email"]').should('exist').as('emailInput');
    cy.get('@emailInput').should('have.attr', 'required');
    const email = 'ramyakancharla@gmail.com';
    cy.get('@emailInput').clear().type(email).should('have.value', email);
  });

it('PD_TC_046–PD_TC_050: validates Home Phone Number field (select India)', () => {
    cy.selectPhoneCountry('Home Phone Number', 'India');
    cy.getFieldByLabel('Home Phone Number').find('input[type="tel"], .iti__tel-input').should('exist').as('homePhoneInput');
    cy.get('@homePhoneInput').clear().type('9392629605').should('have.value', '9392629605');
  });

it('PD_TC_051–PD_TC_054: validates Mobile Phone Number field (select United Kingdom)', () => {
    cy.getFieldByLabel('Mobile Phone Number').as('mobilePhoneField');
    cy.get('@mobilePhoneField').find('.iti__selected-flag').should('exist').click();
    cy.get('.iti__dropdown-content.show', { timeout: 30000 }).should('be.visible');
    cy.get('body').then($body => {
      if ($body.find('.iti__dropdown-content.show #country-search-box').length > 0) {
        cy.get('.iti__dropdown-content.show #country-search-box', { timeout: 30000 }).first().should('be.visible').clear().type('United Kingdom', { delay: 0 });
        cy.wait(500);
      }
    });
    cy.get('.iti__dropdown-content.show', { timeout: 30000 }).should('be.visible').find('.iti__country-list').first().should('be.visible').within(() => {
      cy.contains('.iti__country-name', /^United Kingdom\b/i, { timeout: 10000 }).scrollIntoView().should('be.visible').click({ force: true });
    });
    cy.get('.iti__dropdown-content.show').should('not.exist');
    cy.get('@mobilePhoneField').find('input[type="tel"], .iti__tel-input').should('exist').as('mobilePhoneInput');
    // 1) Enter an INVALID UK number to trigger validation
    cy.get('@mobilePhoneInput').clear().type('12345').blur();
    cy.contains('Please enter a valid International Phone Number', { timeout: 10000 }).should('be.visible');
    // 2) Enter a VALID UK mobile number to clear the error
    cy.get('@mobilePhoneInput').clear().type('07123456789').blur();
    cy.contains('Please enter a valid International Phone Number').should('not.exist');
  });

it('PD_TC_055–PD_TC_056: validates Relationship to other applicant field', () => {
    cy.getFieldByLabel('Relationship to other applicant').as('relationshipField');
    cy.get('@relationshipField').find('input.p-inputtext').should('exist').as('relationshipInput');
    cy.get('@relationshipInput').clear();

    cy.get('@relationshipField').find('.p-error').should('contain.text', 'This field is required.');
    // Type a valid relationship and ensure it is accepted
    cy.get('@relationshipInput').type('relative').should('have.value', 'relative');
    // Error message should disappear once valid value is entered (if shown)
    cy.get('@relationshipField').find('.p-error').should('not.exist');
  });

it('PD_TC_057: validates Country of residence dropdown', 
    () => {
    cy.selectDropdownOption('Country of residence', 'India');
  });

it('PD_TC_058–PD_TC_059: shows correct fields when applicant is a UK resident', () => {
    // Toggle "Are you a UK resident?" to Yes
    cy.contains('label.label-header-edit', 'Are you a UK resident?').closest('.field-container').as('ukResidentField');

    cy.get('@ukResidentField').find('.boolean-toggle-wrapper button').contains('Yes').click();
    // When UK resident = Yes, "Time resided in the UK" and "Do you have a UK passport?" must be shown
    cy.contains('label.label-header-edit', 'Time resided in the UK (in Months)', { timeout: 30000 }).should('be.visible');
    cy.contains('label.label-header-edit', 'Do you have a UK passport?', { timeout: 30000 }).should('be.visible');
    // Profession list and vulnerability question are part of other flows, so don't assert them here
  });

it('PD_TC_060–PD_TC_061: shows correct fields when applicant is NOT a UK resident', () => {
    // Toggle "Are you a UK resident?" to No
    cy.contains('label.label-header-edit', 'Are you a UK resident?').closest('.field-container').as('ukResidentField');

    cy.get('@ukResidentField').find('.boolean-toggle-wrapper button').contains('No').click();
    // Time-resided should be hidden for non‑UK residents
    cy.contains('label.label-header-edit', 'Time resided in the UK (in Months)').should('not.exist');
    // Vulnerability question should be visible
    cy.getFieldByLabel('Does the applicant have a vulnerability the Bank needs to be made aware of to help manage the application?').should('exist');
  });

it('PD_TC_062–PD_TC_064: shows profession list when applicant does NOT have a UK passport', () => {
    // Ensure UK resident is set to Yes so the passport question is visible
    cy.contains('label.label-header-edit', 'Are you a UK resident?').closest('.field-container').as('ukResidentField');
    cy.get('@ukResidentField').find('.boolean-toggle-wrapper button').contains('Yes').click();
    // Toggle "Do you have a UK passport?" to No
    cy.contains('label.label-header-edit', 'Do you have a UK passport?').closest('.field-container').as('ukPassportField');
    cy.get('@ukPassportField').find('.boolean-toggle-wrapper button').contains('No').click();
    // Profession dropdown and its required error should be displayed
    cy.contains('label.label-header-edit', /Do you belong to any of the profession in the below list/i, { timeout: 30000 }).should('be.visible')
      .closest('.field-container').as('professionField');
    cy.get('@professionField').find('.p-error').should('contain.text', 'This field is required.');
    // Select a profession from the dropdown
    cy.selectDropdownOption('Do you belong to any of the profession in the below list:', 'None of the above');
  });

it('PD_TC_065: validates Employment status dropdown', () => {
    cy.selectDropdownOption('Employment status', 'Employed');
  });

it('PD_TC_066–PD_TC_070: validates Linked Jurisdictions accordion and toggle', () => {
    // Find and click the "Linked Jurisdictions" accordion header to expand it
    cy.contains('h4', 'Linked Jurisdictions', { timeout: 30000 }).closest('.p-accordion-header').find('a.p-accordion-header-link').then(($link) => {
        const isExpanded = $link.attr('aria-expanded') === 'true';
        if (!isExpanded) {
          cy.wrap($link).click();
        }
      });
    // Wait for accordion content to be visible and expanded
    cy.contains('h4', 'Linked Jurisdictions').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
    // Wait for the accordion content panel to be visible
    cy.get('.p-accordion-content', { timeout: 30000 }).should('be.visible').and('have.css', 'visibility', 'visible');
    // Wait for the toggle field to be visible inside the expanded accordion
    cy.contains('label.label-header-edit', 'Linked Jurisdictions', { timeout: 30000 }).should('be.visible').closest('.field-container').as('linkedJurisdictionsField');
    // Wait for the boolean toggle wrapper to be visible
    cy.get('@linkedJurisdictionsField').find('.boolean-toggle-wrapper').should('be.visible').and('have.css', 'visibility', 'visible');
    // Click the Yes button directly to select it
    cy.get('@linkedJurisdictionsField').find('.boolean-toggle-wrapper button[aria-label="Yes"]').scrollIntoView().should('be.visible').click({ force: true });
    cy.wait(1000);
    // Verify Yes is now selected (active class)
    cy.get('@linkedJurisdictionsField').find('.boolean-toggle-wrapper button[aria-label="Yes"]').should('have.class', 'active');
    // After clicking Yes, the "What jurisdiction is the applicant linked to?" dropdown should appear
    cy.contains('label.label-header-edit', 'What jurisdiction is the applicant linked to?', { timeout: 30000 }).should('be.visible');
    // Select a jurisdiction from the dropdown
    cy.selectDropdownOption('What jurisdiction is the applicant linked to?', 'India');
    // After clicking Yes, the "Please provide details" field should also appear
    cy.contains('label.label-header-edit', 'Please provide details', { timeout: 30000 }).should('be.visible').closest('.field-container').as('detailsField');
    cy.get('@detailsField').find('input.p-inputtext').should('exist').as('detailsInput');
    cy.get('@detailsInput').clear().type('Linked to India jurisdiction for business purposes').should('have.value', 'Linked to India jurisdiction for business purposes');
  });

it('PD_TC_071–PD_TC_076: validates Dependants accordion and number input', () => {
    // Find and click the "Dependants" accordion header to expand it
    cy.contains('h4', 'Dependants', { timeout: 30000 }).closest('.p-accordion-header').find('a.p-accordion-header-link')
      .then(($link) => {
        const isExpanded = $link.attr('aria-expanded') === 'true';
        if (!isExpanded) {
          cy.wrap($link).click();
        }
      });
    // Wait for accordion content to be visible and expanded
    cy.contains('h4', 'Dependants').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
    // Wait for the accordion content panel to be visible
    cy.get('.p-accordion-content', { timeout: 30000 }).should('be.visible').and('have.css', 'visibility', 'visible');
    // Find the "Do you have any dependants" number input field
    cy.contains('label.label-header-edit', 'Do you have any dependants', { timeout: 30000 }).should('be.visible').closest('.field-container').as('dependantsField');
    // Get the number input and enter a value
    cy.get('@dependantsField').find('input[role="spinbutton"], input.p-inputnumber-input').should('exist').as('dependantsInput');
    cy.get('@dependantsInput').clear().type('1').should('have.value', '1');
    cy.wait(1000);
    // After entering 1, the "Age Dependant 1" field should appear
    cy.contains('label.label-header-edit', 'Age Dependant 1', { timeout: 30000 }).should('be.visible').closest('.field-container').as('ageDependant1Field');
    // Get the number input for Age Dependant 1 and enter a value
    cy.get('@ageDependant1Field').find('input[role="spinbutton"], input.p-inputnumber-input').should('exist').as('ageDependant1Input');
    cy.get('@ageDependant1Input').clear().type('30').should('have.value', '30');
  });

it('PD_TC_077–PD_TC_107 & PD_TC_128–PD_TC_129: validates Current & Previous Addresses and correspondence address', () => {
    // Find and click the "Current Address" accordion header to expand it
    cy.contains('h4', 'Current Address', { timeout: 30000 }).closest('.p-accordion-header').find('a.p-accordion-header-link')
      .then(($link) => {
        const isExpanded = $link.attr('aria-expanded') === 'true';
        if (!isExpanded) {
          cy.wrap($link).click();
        }
      });

    // Wait for accordion content to be visible and expanded
    cy.contains('h4', 'Current Address').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
    // Wait for the accordion content panel to be visible
    cy.get('.p-accordion-content', { timeout: 30000 }).should('be.visible').and('have.css', 'visibility', 'visible');
    // Verify Postcode field exists (may be clipped by parent, so check existence)
    cy.contains('label.label-header-edit', 'Postcode', { timeout: 30000 }).should('exist').closest('.field-container').as('postcodeField');
    // Fill in the Postcode field
    cy.get('@postcodeField').find('input.p-autocomplete-input, input[role="combobox"]').should('exist').as('postcodeInput');
    cy.get('@postcodeInput').clear().type('SW1A 1AA').should('have.value', 'SW1A 1AA');
    // Verify Address line 1 field exists (may be clipped by parent, so check existence)
    cy.contains('label.label-header-edit', 'Address line 1', { timeout: 30000 }).should('exist').closest('.field-container').as('addressLine1Field');
    cy.get('@addressLine1Field').find('input.p-inputtext').should('exist').as('addressLine1Input');
    cy.get('@addressLine1Input').clear().type('123 Main Street').should('have.value', '123 Main Street');
    // Fill in Address line 2 field (optional)
    cy.contains('label.label-header-edit', 'Address line 2', { timeout: 30000 }).should('exist').closest('.field-container').as('addressLine2Field');
    cy.get('@addressLine2Field').find('input.p-inputtext').should('exist').as('addressLine2Input');
    cy.get('@addressLine2Input').clear().type('Apartment 4B').should('have.value', 'Apartment 4B');
    // Fill in Address line 3 field (optional)
    cy.contains('label.label-header-edit', 'Address line 3', { timeout: 30000 }).should('exist').closest('.field-container').as('addressLine3Field');
    cy.get('@addressLine3Field').find('input.p-inputtext').should('exist').as('addressLine3Input');
    cy.get('@addressLine3Input').clear().type('Building A').should('have.value', 'Building A');
    // Fill in City field
    cy.contains('label.label-header-edit', 'City', { timeout: 30000 }).should('exist').closest('.field-container').as('cityField');
    cy.get('@cityField').find('input.p-inputtext').should('exist').as('cityInput');
    cy.get('@cityInput').clear().type('London').should('have.value', 'London');
    // Verify Country dropdown exists (may be clipped by parent, so check existence)
    cy.contains('label.label-header-edit', 'Country', { timeout: 30000 }).should('exist').closest('.field-container').as('countryField');
    cy.selectDropdownOption('Country', 'United Kingdom');
    cy.get('@countryField').find('[role="combobox"]').should('contain.text', 'United Kingdom');
    // Fill in "Date moved to address" field (comes after Country selection)
    cy.contains('label.label-header-edit', 'Date moved to address', { timeout: 30000 }).should('exist').closest('.field-container').as('dateMovedField');
    // Get the date input field
    cy.get('@dateMovedField').find('input[role="combobox"], input.p-inputtext').should('exist').as('dateMovedInput');
    // Enter a date less than 3 years ago (e.g., 01/01/2024) to trigger Previous Address 1 accordion
    cy.get('@dateMovedInput').clear().type('01/01/2024').should('have.value', '01/01/2024');
    // Wait for the Previous Address 1 accordion to appear (if date is less than 3 years)
    cy.wait(1000);
    // Check if "Previous Address 1" accordion appears (it should if date is less than 3 years)
    cy.get('body').then(($body) => {
      if ($body.find('h4[id="Previous Address 1"]').length > 0) {
        // Previous Address 1 accordion exists, expand it if not already expanded
        cy.contains('h4', 'Previous Address 1', { timeout: 30000 }).closest('.p-accordion-header').find('a.p-accordion-header-link')
          .then(($link) => {
            const isExpanded = $link.attr('aria-expanded') === 'true';
            if (!isExpanded) {
              cy.wrap($link).click();
            }
          });
        // Wait for accordion content to be visible
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
        cy.wait(500);
        // Fill in Previous Address 1 Postcode
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Postcode', { timeout: 30000 }).should('exist')
          .closest('.field-container').find('input.p-autocomplete-input, input[role="combobox"]').first().clear().type('SW1A 1AA');
        // Fill in Previous Address 1 Address line 1
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Address line 1', { timeout: 30000 }).should('exist')
          .closest('.field-container').find('input.p-inputtext').first().clear().type('456 Previous Street');
        // Fill in Previous Address 1 Address line 2 (optional)
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Address line 2', { timeout: 30000 }).should('exist')
          .closest('.field-container').find('input.p-inputtext').first().clear().type('Suite 2A');
        // Fill in Previous Address 1 Address line 3 (optional)
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Address line 3', { timeout: 30000 }).should('exist')
          .closest('.field-container').find('input.p-inputtext').first().clear().type('Building B');
        // Fill in Previous Address 1 City
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'City', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input.p-inputtext').first().clear().type('London');
        // Fill in Previous Address 1 Country - find the Country field within the accordion content
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Country', { timeout: 30000 }).should('exist').closest('.field-container').as('prevAddress1CountryField');
        // Open the dropdown
        cy.get('@prevAddress1CountryField').find('[aria-label="dropdown trigger"]').click();
        // Select United Kingdom from the dropdown
        cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 30000 }).should('have.length.at.least', 1).first()
.should('be.visible')
          .within(() => {
            cy.contains('United Kingdom')
              .scrollIntoView().click();
          });
        // Verify selection
        cy.get('@prevAddress1CountryField').find('[role="combobox"]').should('contain.text', 'United Kingdom');
        // Fill in Previous Address 1 Date moved to address
        // Enter 13/09/2023 to trigger Previous Address 2 accordion to open automatically
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Date moved to address', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input[role="combobox"], input.p-inputtext').first().clear().type('13/09/2023', { delay: 0 });

        // Wait for Previous Address 2 accordion to appear and verify it opens automatically
        cy.contains('h4', 'Previous Address 2', { timeout: 30000 }).should('exist').closest('.p-accordion-header').find('a.p-accordion-header-link')
          .should('have.attr', 'aria-expanded', 'true');
        // Verify the accordion content is visible
        cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content').should('be.visible').and('have.css', 'visibility', 'visible');
        // Fill in Previous Address 1 Who owned this property
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Who owned this property ?', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input.p-inputtext').first().clear().type('Self');

        // Check if "Previous Address 2" accordion appears (it should if date is less than 3 years)
        cy.get('body').then(($body) => {
          if ($body.find('h4[id="Previous Address 2"]').length > 0) {
            // Previous Address 2 accordion exists, expand it if not already expanded
            cy.contains('h4', 'Previous Address 2', { timeout: 30000 }).closest('.p-accordion-header').find('a.p-accordion-header-link')
              .then(($link) => {
                const isExpanded = $link.attr('aria-expanded') === 'true';
                if (!isExpanded) {
                  cy.wrap($link).click();
                }
              });
            // Wait for accordion content to be visible
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
            cy.wait(500);
            // Fill in Previous Address 2 Postcode
        cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Postcode', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input.p-autocomplete-input, input[role="combobox"]').first().clear().type('SW1A 1AA');
            // Fill in Previous Address 2 Address line 1
        cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Address line 1', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input.p-inputtext').first().clear().type('789 Old Street');
            // Fill in Previous Address 2 Address line 2 (optional)
        cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Address line 2', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input.p-inputtext').first().clear().type('Unit 5C');
            // Fill in Previous Address 2 Address line 3 (optional)
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
              .contains('label.label-header-edit', 'Address line 3', { timeout: 30000 }).should('exist').closest('.field-container')
              .find('input.p-inputtext').first().clear().type('Block C');

            // Fill in Previous Address 2 City
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
              .contains('label.label-header-edit', 'City', { timeout: 30000 }).should('exist').closest('.field-container')
              .find('input.p-inputtext').first().clear().type('Manchester');

            // Fill in Previous Address 2 Country
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
              .contains('label.label-header-edit', 'Country', { timeout: 30000 }).should('exist').closest('.field-container').as('prevAddress2CountryField');

            // Open the dropdown
            cy.get('@prevAddress2CountryField').find('[aria-label="dropdown trigger"]').click();

            // Select United Kingdom from the dropdown
            cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 30000 }).should('have.length.at.least', 1).first().should('be.visible').within(() => {
                cy.contains('United Kingdom').scrollIntoView().click();
              });

            // Verify selection
            cy.get('@prevAddress2CountryField').find('[role="combobox"]').should('contain.text', 'United Kingdom');

            // Fill in Previous Address 2 Date moved to address
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
              .contains('label.label-header-edit', 'Date moved to address', { timeout: 30000 }).should('exist').closest('.field-container')
              .find('input[role="combobox"], input.p-inputtext').first().clear().type('01/01/2024');
            // Fill in Previous Address 2 Who owned this property
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
              .contains('label.label-header-edit', 'Who owned this property ?', { timeout: 30000 }).should('exist').closest('.field-container')
              .find('input.p-inputtext').first().clear().type('Rented');
          }
        });
      }
    });

    // Verify Residential status dropdown exists (may be clipped by parent, so check existence)
    cy.contains('label.label-header-edit', 'Residential status', { timeout: 30000 }).should('exist').closest('.field-container').as('residentialStatusField');
    // Select Residential status from dropdown
    cy.selectDropdownOption('Residential status', 'Owner with mortgage / Purchase plan');
    // Verify Residential status selection was successful
    cy.get('@residentialStatusField').find('[role="combobox"]').should('contain.text', 'Owner with mortgage / Purchase plan');
    // Verify "Is this your correspondence address?" toggle exists (may be clipped by parent, so check existence)
    cy.contains('label.label-header-edit', 'Is this your correspondence address?', { timeout: 30000 }).should('exist')
      .closest('.field-container').as('correspondenceAddressField');
    // Verify the toggle buttons exist and click No
    cy.get('@correspondenceAddressField').find('.boolean-toggle-wrapper').should('exist').find('button').should('have.length', 2); // Should have Yes and No buttons
    // Click No button for correspondence address - this should open the Correspondence Address accordion
    cy.get('@correspondenceAddressField').find('.boolean-toggle-wrapper button[aria-label="No"]').scrollIntoView().should('exist').click({ force: true });
    cy.wait(500);
    // Verify No is now selected (active class)
    cy.get('@correspondenceAddressField').find('.boolean-toggle-wrapper button[aria-label="No"]').should('have.class', 'active');
    // Wait for and verify that the Correspondence Address accordion opens automatically
    cy.contains('h4', 'Correspondence Address', { timeout: 30000 }).should('exist').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
    // Verify the accordion content is visible
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content').should('be.visible').and('have.css', 'visibility', 'visible');
    cy.wait(500);
    // Fill in Correspondence Address Postcode (required)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Postcode', { timeout: 30000 })
      .should('exist').closest('.field-container').find('input.p-autocomplete-input, input[role="combobox"]')
      .first().clear().type('SW1A 1AA');
    // Fill in Correspondence Address line 1 (required)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Address line 1', { timeout: 30000 })
      .should('exist').closest('.field-container').find('input.p-inputtext').first().clear().type('123 Correspondence Street');
    // Fill in Correspondence Address line 2 (optional)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Address line 2', { timeout: 30000 })
      .should('exist').closest('.field-container').find('input.p-inputtext').first().clear().type('Suite 5A');
    // Fill in Correspondence Address line 3 (optional)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content')
      .contains('label.label-header-edit', 'Address line 3', { timeout: 30000 }).should('exist')
      .closest('.field-container').find('input.p-inputtext').first().clear().type('Building C');
    // Fill in Correspondence Address City (optional)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'City', { timeout: 30000 }).should('exist')
      .closest('.field-container').find('input.p-inputtext').first().clear().type('London');
    // Fill in Correspondence Address Country (required)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content')
      .contains('label.label-header-edit', 'Country', { timeout: 30000 }).should('exist').closest('.field-container')
      .as('correspondenceCountryField');
    // Open the dropdown
    cy.get('@correspondenceCountryField').find('[aria-label="dropdown trigger"]').click();
    // Select United Kingdom from the dropdown
    cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 30000 }).should('have.length.at.least', 1).first()
      .should('be.visible').within(() => {
        cy.contains('United Kingdom')
          .scrollIntoView().click();
      });
    // Verify selection
    cy.get('@correspondenceCountryField').find('[role="combobox"]').should('contain.text', 'United Kingdom');
  });

it('PD_TC_118–PD_TC_125: validates Marketing Preferences accordion and toggles', () => {
    // Open Marketing Preferences accordion using the page object
    personalDetailsPage.expandAccordion('Marketing Preferences');
    // Set all four marketing preference toggles to Yes using reusable helper
    ['Email', 'Post', 'Telephone', 'Text Message'].forEach((label) => {
      personalDetailsPage.setMarketingPreference(label, 'Yes');
    });
  });
});

// Second Applicant: Jagathi Sajja
describe('Personal Details form for Jagathi Sajja - Application 00181412', () => {
  let personalDetailsPage;

  before(() => {
    cy.openPersonalDetails('Jagathi Sajja', '00181412');
    personalDetailsPage = new PersonalDetailsPage();
  });

it('PD_TC_001–PD_TC_002: opens Personal Details page successfully', () => {
    // Verify page loaded by checking for title in h3.card-title-wrapper (matches inspected HTML structure)
    cy.get('h3.card-title-wrapper.m-0', { timeout: 30000 })
      .should('exist')
      .and('contain.text', 'Personal Details')
      .and('contain.text', 'Jagathi Sajja');

    // Verify Save button exists (confirms form page loaded)
    cy.contains('button', 'Save', { timeout: 20000 }).should('be.visible');

    // Verify form fields are present (confirms Personal Details form is loaded)
    cy.get('label.label-header-edit').first().should('exist');
  });

it('PD_TC_003–PD_TC_007: validates Title dropdown', () => {
    cy.getFieldByLabel('Title').as('titleField');
    cy.get('@titleField').find('[role="combobox"]').as('titleDropdown');
    cy.get('@titleDropdown').should('exist').and('have.attr', 'aria-required', 'true');
    cy.get('@titleField').find('[aria-label="dropdown trigger"]').click();
    cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 20000 }).should('be.visible').within(() => {
        cy.contains('Miss').should('exist');
      });
    cy.contains('.p-dropdown-item', 'Miss').click();
    cy.get('@titleDropdown').should('contain.text', 'Miss');
  });

it('PD_TC_008–PD_TC_013: validates First and Middle Name(s) field', () => {
    cy.getFieldByLabel('First and Middle Name(s)').as('firstMidField');
    cy.get('@firstMidField').find('input, textarea').should('exist').as('firstMidInput');
    cy.get('@firstMidInput').clear().type('A'.repeat(50), { delay: 0 });
    cy.get('@firstMidField').find('.p-error').should('contain.text', 'You have exceeded the maximum length of characters.');
    cy.get('@firstMidInput').clear().type('Jagathi').should('have.value', 'Jagathi');
  });

it('PD_TC_014–PD_TC_018: validates Last Name field', () => {
    cy.getFieldByLabel('Last Name').as('lastNameField');
    cy.get('@lastNameField').find('input.p-inputtext').should('exist').as('lastNameInput');
    cy.get('@lastNameInput').clear();
    cy.get('@lastNameField').find('.p-error').should('contain.text', 'This field is required.');
    cy.get('@lastNameInput').clear().type('Sajja').should('have.value', 'Sajja');
  });

it('PD_TC_019–PD_TC_021: validates Alias/Maiden name (if applicable) field', () => {
    cy.getFieldByLabel('Alias/Maiden name (if applicable)').as('aliasField');

    cy.get('@aliasField').find('input.p-inputtext').should('exist').as('aliasInput');

    cy.get('@aliasInput').clear().type('chowdary').should('have.value', 'chowdary');
  });

it('PD_TC_022–PD_TC_026: validates Gender dropdown', () => {
    cy.selectDropdownOption('Gender', 'Female');
  });

it('PD_TC_027–PD_TC_032: validates Date of Birth field', () => {
    cy.getFieldByLabel('Date of Birth').as('dobField');
    cy.get('@dobField').find('input.p-inputtext').should('exist').as('dobInput');
    cy.get('@dobInput').should('have.attr', 'aria-required', 'true');
    const dob = '14/07/2003';
    cy.get('@dobInput').clear().type(dob, { delay: 0 }).should('have.value', dob);
    cy.get('@dobField').find('button.p-datepicker-trigger').click();
    cy.get('.p-datepicker', { timeout: 20000 }).should('be.visible');
  });

it('PD_TC_033–PD_TC_034: validates Marital Status dropdown', () => {
    cy.selectDropdownOption('Marital Status', 'Single');
  });

it('PD_TC_035–PD_TC_036: validates Nationality dropdown', () => {
    cy.selectDropdownOption('Nationality', 'Indian');
  });

it('PD_TC_037–PD_TC_038: validates Tax Payer dropdown', () => {
    cy.selectDropdownOption('Tax Payer', 'Not a UK Taxpayer');
  });

it('PD_TC_039: validates Country of Tax Residence for the Applicant dropdown', () => {
    cy.selectDropdownOption('Country of Tax Residence for the Applicant', 'India');
  });

it('PD_TC_040–PD_TC_045: validates Email address field', () => {
    cy.getFieldByLabel('Email address').as('emailField');
    cy.get('@emailField').find('input[type="email"]').should('exist').as('emailInput');
    cy.get('@emailInput').should('have.attr', 'required');
    const email = 'jagathi@gmail.com';
    cy.get('@emailInput').clear().type(email).should('have.value', email);
  });

it('PD_TC_046–PD_TC_050: validates Home Phone Number field (select India)', () => {
    cy.selectPhoneCountry('Home Phone Number', 'India');
    cy.getFieldByLabel('Home Phone Number').find('input[type="tel"], .iti__tel-input').should('exist').as('homePhoneInput');
    cy.get('@homePhoneInput').clear().type('9392629605').should('have.value', '9392629605');
  });

it('PD_TC_051–PD_TC_054: validates Mobile Phone Number field (select United Kingdom)', () => {
    cy.getFieldByLabel('Mobile Phone Number').as('mobilePhoneField');
    cy.get('@mobilePhoneField').find('.iti__selected-flag').should('exist').click();
    cy.get('.iti__dropdown-content.show', { timeout: 30000 }).should('be.visible');
    cy.get('body').then($body => {
      if ($body.find('.iti__dropdown-content.show #country-search-box').length > 0) {
        cy.get('.iti__dropdown-content.show #country-search-box', { timeout: 30000 }).first().should('be.visible').clear().type('United Kingdom', { delay: 0 });
        cy.wait(500);
      }
    });
    cy.get('.iti__dropdown-content.show', { timeout: 30000 }).should('be.visible').find('.iti__country-list').first().should('be.visible').within(() => {
      cy.contains('.iti__country-name', /^United Kingdom\b/i, { timeout: 10000 }).scrollIntoView().should('be.visible').click({ force: true });
    });
    cy.get('.iti__dropdown-content.show').should('not.exist');
    cy.get('@mobilePhoneField').find('input[type="tel"], .iti__tel-input').should('exist').as('mobilePhoneInput');
    // 1) Enter an INVALID UK number to trigger validation
    cy.get('@mobilePhoneInput').clear().type('12345').blur();
    cy.contains('Please enter a valid International Phone Number', { timeout: 10000 }).should('be.visible');
    // 2) Enter a VALID UK mobile number to clear the error
    cy.get('@mobilePhoneInput').clear().type('07400012345').blur();
    cy.contains('Please enter a valid International Phone Number').should('not.exist');
  });

it('PD_TC_055–PD_TC_056: validates Relationship to other applicant field', () => {
    cy.getFieldByLabel('Relationship to other applicant').as('relationshipField');
    cy.get('@relationshipField').find('input.p-inputtext').should('exist').as('relationshipInput');
    cy.get('@relationshipInput').clear();

    cy.get('@relationshipField').find('.p-error').should('contain.text', 'This field is required.');
    // Type a valid relationship and ensure it is accepted
    cy.get('@relationshipInput').type('friends').should('have.value', 'friends');
    // Error message should disappear once valid value is entered (if shown)
    cy.get('@relationshipField').find('.p-error').should('not.exist');
  });

it('PD_TC_057: validates Country of residence dropdown', 
    () => {
    cy.selectDropdownOption('Country of residence', 'United Kingdom');
  });

it('PD_TC_058–PD_TC_059: shows correct fields when applicant is a UK resident', () => {
    // Toggle "Are you a UK resident?" to Yes
    cy.contains('label.label-header-edit', 'Are you a UK resident?').closest('.field-container').as('ukResidentField');

    cy.get('@ukResidentField').find('.boolean-toggle-wrapper button').contains('Yes').click();
    // When UK resident = Yes, "Time resided in the UK" and "Do you have a UK passport?" must be shown
    cy.contains('label.label-header-edit', 'Time resided in the UK (in Months)', { timeout: 30000 }).should('be.visible');
    cy.contains('label.label-header-edit', 'Do you have a UK passport?', { timeout: 30000 }).should('be.visible');
    // Profession list and vulnerability question are part of other flows, so don't assert them here
  });

it('PD_TC_060–PD_TC_061: shows correct fields when applicant is NOT a UK resident', () => {
    // Toggle "Are you a UK resident?" to No
    cy.contains('label.label-header-edit', 'Are you a UK resident?').closest('.field-container').as('ukResidentField');

    cy.get('@ukResidentField').find('.boolean-toggle-wrapper button').contains('No').click();
    // Time-resided should be hidden for non‑UK residents
    cy.contains('label.label-header-edit', 'Time resided in the UK (in Months)').should('not.exist');
    // Vulnerability question should be visible
    cy.getFieldByLabel('Does the applicant have a vulnerability the Bank needs to be made aware of to help manage the application?').should('exist');
  });

it('PD_TC_062–PD_TC_064: shows profession list when applicant does NOT have a UK passport', () => {
    // Ensure UK resident is set to Yes so the passport question is visible
    cy.contains('label.label-header-edit', 'Are you a UK resident?').closest('.field-container').as('ukResidentField');
    cy.get('@ukResidentField').find('.boolean-toggle-wrapper button').contains('Yes').click();
    // Toggle "Do you have a UK passport?" to No
    cy.contains('label.label-header-edit', 'Do you have a UK passport?').closest('.field-container').as('ukPassportField');
    cy.get('@ukPassportField').find('.boolean-toggle-wrapper button').contains('No').click();
    // Profession dropdown and its required error should be displayed
    cy.contains('label.label-header-edit', /Do you belong to any of the profession in the below list/i, { timeout: 30000 }).should('be.visible')
      .closest('.field-container').as('professionField');
    cy.get('@professionField').find('.p-error').should('contain.text', 'This field is required.');
    // Select a profession from the dropdown
    cy.selectDropdownOption('Do you belong to any of the profession in the below list:', 'None of the above');
  });

it('PD_TC_065: validates Employment status dropdown', () => {
    cy.selectDropdownOption('Employment status', 'Employed');
  });

it('PD_TC_066–PD_TC_070: validates Linked Jurisdictions accordion and toggle', () => {
    // Find and click the "Linked Jurisdictions" accordion header to expand it
    cy.contains('h4', 'Linked Jurisdictions', { timeout: 30000 }).closest('.p-accordion-header').find('a.p-accordion-header-link').then(($link) => {
        const isExpanded = $link.attr('aria-expanded') === 'true';
        if (!isExpanded) {
          cy.wrap($link).click();
        }
      });
    // Wait for accordion content to be visible and expanded
    cy.contains('h4', 'Linked Jurisdictions').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
    // Wait for the accordion content panel to be visible
    cy.get('.p-accordion-content', { timeout: 30000 }).should('be.visible').and('have.css', 'visibility', 'visible');
    // Wait for the toggle field to be visible inside the expanded accordion
    cy.contains('label.label-header-edit', 'Linked Jurisdictions', { timeout: 30000 }).should('be.visible').closest('.field-container').as('linkedJurisdictionsField');
    // Wait for the boolean toggle wrapper to be visible
    cy.get('@linkedJurisdictionsField').find('.boolean-toggle-wrapper').should('be.visible').and('have.css', 'visibility', 'visible');
    // Click the Yes button directly to select it
    cy.get('@linkedJurisdictionsField').find('.boolean-toggle-wrapper button[aria-label="Yes"]').scrollIntoView().should('be.visible').click({ force: true });
    cy.wait(1000);
    // Verify Yes is now selected (active class)
    cy.get('@linkedJurisdictionsField').find('.boolean-toggle-wrapper button[aria-label="Yes"]').should('have.class', 'active');
    // After clicking Yes, the "What jurisdiction is the applicant linked to?" dropdown should appear
    cy.contains('label.label-header-edit', 'What jurisdiction is the applicant linked to?', { timeout: 30000 }).should('be.visible');
    // Select a jurisdiction from the dropdown
    cy.selectDropdownOption('What jurisdiction is the applicant linked to?', 'India');
    // After clicking Yes, the "Please provide details" field should also appear
    cy.contains('label.label-header-edit', 'Please provide details', { timeout: 30000 }).should('be.visible').closest('.field-container').as('detailsField');
    cy.get('@detailsField').find('input.p-inputtext').should('exist').as('detailsInput');
    cy.get('@detailsInput').clear().type('Linked to India jurisdiction for business purposes').should('have.value', 'Linked to India jurisdiction for business purposes');
  });

it('PD_TC_071–PD_TC_076: validates Dependants accordion and number input', () => {
    // Find and click the "Dependants" accordion header to expand it
    cy.contains('h4', 'Dependants', { timeout: 30000 }).closest('.p-accordion-header').find('a.p-accordion-header-link')
      .then(($link) => {
        const isExpanded = $link.attr('aria-expanded') === 'true';
        if (!isExpanded) {
          cy.wrap($link).click();
        }
      });
    // Wait for accordion content to be visible and expanded
    cy.contains('h4', 'Dependants').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
    // Wait for the accordion content panel to be visible
    cy.get('.p-accordion-content', { timeout: 30000 }).should('be.visible').and('have.css', 'visibility', 'visible');
    // Find the "Do you have any dependants" number input field
    cy.contains('label.label-header-edit', 'Do you have any dependants', { timeout: 30000 }).should('be.visible').closest('.field-container').as('dependantsField');
    // Get the number input and enter a value
    cy.get('@dependantsField').find('input[role="spinbutton"], input.p-inputnumber-input').should('exist').as('dependantsInput');
    cy.get('@dependantsInput').clear().type('1').should('have.value', '1');
    cy.wait(1000);
    // After entering 1, the "Age Dependant 1" field should appear
    cy.contains('label.label-header-edit', 'Age Dependant 1', { timeout: 30000 }).should('be.visible').closest('.field-container').as('ageDependant1Field');
    // Get the number input for Age Dependant 1 and enter a value
    cy.get('@ageDependant1Field').find('input[role="spinbutton"], input.p-inputnumber-input').should('exist').as('ageDependant1Input');
    cy.get('@ageDependant1Input').clear().type('30').should('have.value', '30');
  });

it('PD_TC_077–PD_TC_107 & PD_TC_128–PD_TC_129: validates Current & Previous Addresses and correspondence address', () => {
    // Find and click the "Current Address" accordion header to expand it
    cy.contains('h4', 'Current Address', { timeout: 30000 }).closest('.p-accordion-header').find('a.p-accordion-header-link')
      .then(($link) => {
        const isExpanded = $link.attr('aria-expanded') === 'true';
        if (!isExpanded) {
          cy.wrap($link).click();
        }
      });

    // Wait for accordion content to be visible and expanded
    cy.contains('h4', 'Current Address').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
    // Wait for the accordion content panel to be visible
    cy.get('.p-accordion-content', { timeout: 30000 }).should('be.visible').and('have.css', 'visibility', 'visible');
    // Verify Postcode field exists (may be clipped by parent, so check existence)
    cy.contains('label.label-header-edit', 'Postcode', { timeout: 30000 }).should('exist').closest('.field-container').as('postcodeField');
    // Fill in the Postcode field
    cy.get('@postcodeField').find('input.p-autocomplete-input, input[role="combobox"]').should('exist').as('postcodeInput');
    cy.get('@postcodeInput').clear().type('SW1A 1AA').should('have.value', 'SW1A 1AA');
    // Verify Address line 1 field exists (may be clipped by parent, so check existence)
    cy.contains('label.label-header-edit', 'Address line 1', { timeout: 30000 }).should('exist').closest('.field-container').as('addressLine1Field');
    cy.get('@addressLine1Field').find('input.p-inputtext').should('exist').as('addressLine1Input');
    cy.get('@addressLine1Input').clear().type('123 Main Street').should('have.value', '123 Main Street');
    // Fill in Address line 2 field (optional)
    cy.contains('label.label-header-edit', 'Address line 2', { timeout: 30000 }).should('exist').closest('.field-container').as('addressLine2Field');
    cy.get('@addressLine2Field').find('input.p-inputtext').should('exist').as('addressLine2Input');
    cy.get('@addressLine2Input').clear().type('Apartment 4B').should('have.value', 'Apartment 4B');
    // Fill in Address line 3 field (optional)
    cy.contains('label.label-header-edit', 'Address line 3', { timeout: 30000 }).should('exist').closest('.field-container').as('addressLine3Field');
    cy.get('@addressLine3Field').find('input.p-inputtext').should('exist').as('addressLine3Input');
    cy.get('@addressLine3Input').clear().type('Building A').should('have.value', 'Building A');
    // Fill in City field
    cy.contains('label.label-header-edit', 'City', { timeout: 30000 }).should('exist').closest('.field-container').as('cityField');
    cy.get('@cityField').find('input.p-inputtext').should('exist').as('cityInput');
    cy.get('@cityInput').clear().type('London').should('have.value', 'London');
    // Verify Country dropdown exists (may be clipped by parent, so check existence)
    cy.contains('label.label-header-edit', 'Country', { timeout: 30000 }).should('exist').closest('.field-container').as('countryField');
    cy.selectDropdownOption('Country', 'United Kingdom');
    cy.get('@countryField').find('[role="combobox"]').should('contain.text', 'United Kingdom');
    // Fill in "Date moved to address" field (comes after Country selection)
    cy.contains('label.label-header-edit', 'Date moved to address', { timeout: 30000 }).should('exist').closest('.field-container').as('dateMovedField');
    // Get the date input field
    cy.get('@dateMovedField').find('input[role="combobox"], input.p-inputtext').should('exist').as('dateMovedInput');
    // Enter a date less than 3 years ago (e.g., 01/01/2024) to trigger Previous Address 1 accordion
    cy.get('@dateMovedInput').clear().type('01/01/2024').should('have.value', '01/01/2024');
    // Wait for the Previous Address 1 accordion to appear (if date is less than 3 years)
    cy.wait(1000);
    // Check if "Previous Address 1" accordion appears (it should if date is less than 3 years)
    cy.get('body').then(($body) => {
      if ($body.find('h4[id="Previous Address 1"]').length > 0) {
        // Previous Address 1 accordion exists, expand it if not already expanded
        cy.contains('h4', 'Previous Address 1', { timeout: 30000 }).closest('.p-accordion-header').find('a.p-accordion-header-link')
          .then(($link) => {
            const isExpanded = $link.attr('aria-expanded') === 'true';
            if (!isExpanded) {
              cy.wrap($link).click();
            }
          });
        // Wait for accordion content to be visible
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
        cy.wait(500);
        // Fill in Previous Address 1 Postcode
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Postcode', { timeout: 30000 }).should('exist')
          .closest('.field-container').find('input.p-autocomplete-input, input[role="combobox"]').first().clear().type('SW1A 1AA');
        // Fill in Previous Address 1 Address line 1
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Address line 1', { timeout: 30000 }).should('exist')
          .closest('.field-container').find('input.p-inputtext').first().clear().type('456 Previous Street');
        // Fill in Previous Address 1 Address line 2 (optional)
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Address line 2', { timeout: 30000 }).should('exist')
          .closest('.field-container').find('input.p-inputtext').first().clear().type('Suite 2A');
        // Fill in Previous Address 1 Address line 3 (optional)
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Address line 3', { timeout: 30000 }).should('exist')
          .closest('.field-container').find('input.p-inputtext').first().clear().type('Building B');
        // Fill in Previous Address 1 City
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'City', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input.p-inputtext').first().clear().type('London');
        // Fill in Previous Address 1 Country - find the Country field within the accordion content
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Country', { timeout: 30000 }).should('exist').closest('.field-container').as('prevAddress1CountryField');
        // Open the dropdown
        cy.get('@prevAddress1CountryField').find('[aria-label="dropdown trigger"]').click();
        // Select United Kingdom from the dropdown
        cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 30000 }).should('have.length.at.least', 1).first()
.should('be.visible')
          .within(() => {
            cy.contains('United Kingdom')
              .scrollIntoView().click();
          });
        // Verify selection
        cy.get('@prevAddress1CountryField').find('[role="combobox"]').should('contain.text', 'United Kingdom');
        // Fill in Previous Address 1 Date moved to address
        // Enter 13/09/2023 to trigger Previous Address 2 accordion to open automatically
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Date moved to address', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input[role="combobox"], input.p-inputtext').first().clear().type('13/09/2023', { delay: 0 });

        // Wait for Previous Address 2 accordion to appear and verify it opens automatically
        cy.contains('h4', 'Previous Address 2', { timeout: 30000 }).should('exist').closest('.p-accordion-header').find('a.p-accordion-header-link')
          .should('have.attr', 'aria-expanded', 'true');
        // Verify the accordion content is visible
        cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content').should('be.visible').and('have.css', 'visibility', 'visible');
        // Fill in Previous Address 1 Who owned this property
        cy.contains('h4', 'Previous Address 1').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Who owned this property ?', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input.p-inputtext').first().clear().type('Self');

        // Check if "Previous Address 2" accordion appears (it should if date is less than 3 years)
        cy.get('body').then(($body) => {
          if ($body.find('h4[id="Previous Address 2"]').length > 0) {
            // Previous Address 2 accordion exists, expand it if not already expanded
            cy.contains('h4', 'Previous Address 2', { timeout: 30000 }).closest('.p-accordion-header').find('a.p-accordion-header-link')
              .then(($link) => {
                const isExpanded = $link.attr('aria-expanded') === 'true';
                if (!isExpanded) {
                  cy.wrap($link).click();
                }
              });
            // Wait for accordion content to be visible
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
            cy.wait(500);
            // Fill in Previous Address 2 Postcode
        cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Postcode', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input.p-autocomplete-input, input[role="combobox"]').first().clear().type('SW1A 1AA');
            // Fill in Previous Address 2 Address line 1
        cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Address line 1', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input.p-inputtext').first().clear().type('789 Old Street');
            // Fill in Previous Address 2 Address line 2 (optional)
        cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
          .contains('label.label-header-edit', 'Address line 2', { timeout: 30000 }).should('exist').closest('.field-container')
          .find('input.p-inputtext').first().clear().type('Unit 5C');
            // Fill in Previous Address 2 Address line 3 (optional)
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
              .contains('label.label-header-edit', 'Address line 3', { timeout: 30000 }).should('exist').closest('.field-container')
              .find('input.p-inputtext').first().clear().type('Block C');

            // Fill in Previous Address 2 City
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
              .contains('label.label-header-edit', 'City', { timeout: 30000 }).should('exist').closest('.field-container')
              .find('input.p-inputtext').first().clear().type('Manchester');

            // Fill in Previous Address 2 Country
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
              .contains('label.label-header-edit', 'Country', { timeout: 30000 }).should('exist').closest('.field-container').as('prevAddress2CountryField');

            // Open the dropdown
            cy.get('@prevAddress2CountryField').find('[aria-label="dropdown trigger"]').click();

            // Select United Kingdom from the dropdown
            cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 30000 }).should('have.length.at.least', 1).first().should('be.visible').within(() => {
                cy.contains('United Kingdom').scrollIntoView().click();
              });

            // Verify selection
            cy.get('@prevAddress2CountryField').find('[role="combobox"]').should('contain.text', 'United Kingdom');

            // Fill in Previous Address 2 Date moved to address
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
              .contains('label.label-header-edit', 'Date moved to address', { timeout: 30000 }).should('exist').closest('.field-container')
              .find('input[role="combobox"], input.p-inputtext').first().clear().type('01/01/2024');
            // Fill in Previous Address 2 Who owned this property
            cy.contains('h4', 'Previous Address 2').closest('.p-accordion-tab').find('.p-accordion-content')
              .contains('label.label-header-edit', 'Who owned this property ?', { timeout: 30000 }).should('exist').closest('.field-container')
              .find('input.p-inputtext').first().clear().type('Rented');
          }
        });
      }
    });

    // Verify Residential status dropdown exists (may be clipped by parent, so check existence)
    cy.contains('label.label-header-edit', 'Residential status', { timeout: 30000 }).should('exist').closest('.field-container').as('residentialStatusField');
    // Select Residential status from dropdown
    cy.selectDropdownOption('Residential status', 'Owner with mortgage / Purchase plan');
    // Verify Residential status selection was successful
    cy.get('@residentialStatusField').find('[role="combobox"]').should('contain.text', 'Owner with mortgage / Purchase plan');
    // Verify "Is this your correspondence address?" toggle exists (may be clipped by parent, so check existence)
    cy.contains('label.label-header-edit', 'Is this your correspondence address?', { timeout: 30000 }).should('exist')
      .closest('.field-container').as('correspondenceAddressField');
    // Verify the toggle buttons exist and click No
    cy.get('@correspondenceAddressField').find('.boolean-toggle-wrapper').should('exist').find('button').should('have.length', 2); // Should have Yes and No buttons
    // Click No button for correspondence address - this should open the Correspondence Address accordion
    cy.get('@correspondenceAddressField').find('.boolean-toggle-wrapper button[aria-label="No"]').scrollIntoView().should('exist').click({ force: true });
    cy.wait(500);
    // Verify No is now selected (active class)
    cy.get('@correspondenceAddressField').find('.boolean-toggle-wrapper button[aria-label="No"]').should('have.class', 'active');
    // Wait for and verify that the Correspondence Address accordion opens automatically
    cy.contains('h4', 'Correspondence Address', { timeout: 30000 }).should('exist').closest('.p-accordion-header').find('a.p-accordion-header-link').should('have.attr', 'aria-expanded', 'true');
    // Verify the accordion content is visible
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content').should('be.visible').and('have.css', 'visibility', 'visible');
    cy.wait(500);
    // Fill in Correspondence Address Postcode (required)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Postcode', { timeout: 30000 })
      .should('exist').closest('.field-container').find('input.p-autocomplete-input, input[role="combobox"]')
      .first().clear().type('SW1A 1AA');
    // Fill in Correspondence Address line 1 (required)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Address line 1', { timeout: 30000 })
      .should('exist').closest('.field-container').find('input.p-inputtext').first().clear().type('123 Correspondence Street');
    // Fill in Correspondence Address line 2 (optional)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'Address line 2', { timeout: 30000 })
      .should('exist').closest('.field-container').find('input.p-inputtext').first().clear().type('Suite 5A');
    // Fill in Correspondence Address line 3 (optional)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content')
      .contains('label.label-header-edit', 'Address line 3', { timeout: 30000 }).should('exist')
      .closest('.field-container').find('input.p-inputtext').first().clear().type('Building C');
    // Fill in Correspondence Address City (optional)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content').contains('label.label-header-edit', 'City', { timeout: 30000 }).should('exist')
      .closest('.field-container').find('input.p-inputtext').first().clear().type('London');
    // Fill in Correspondence Address Country (required)
    cy.contains('h4', 'Correspondence Address').closest('.p-accordion-tab').find('.p-accordion-content')
      .contains('label.label-header-edit', 'Country', { timeout: 30000 }).should('exist').closest('.field-container')
      .as('correspondenceCountryField');
    // Open the dropdown
    cy.get('@correspondenceCountryField').find('[aria-label="dropdown trigger"]').click();
    // Select United Kingdom from the dropdown
    cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 30000 }).should('have.length.at.least', 1).first()
      .should('be.visible').within(() => {
        cy.contains('United Kingdom')
          .scrollIntoView().click();
      });
    // Verify selection
    cy.get('@correspondenceCountryField').find('[role="combobox"]').should('contain.text', 'United Kingdom');
  });

it('PD_TC_118–PD_TC_125: validates Marketing Preferences accordion and toggles', () => {
    // Open Marketing Preferences accordion using the page object
    personalDetailsPage.expandAccordion('Marketing Preferences');
    // Set all four marketing preference toggles to Yes using reusable helper
    ['Email', 'Post', 'Telephone', 'Text Message'].forEach((label) => {
      personalDetailsPage.setMarketingPreference(label, 'Yes');
    });
  });
});
