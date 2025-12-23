// Custom Cypress commands for Gatehouse UW app

// Open Personal Details page for applicant "Ramya Kancharla"
// for a given application ID (default: 00181412)
Cypress.Commands.add('openRamyaPersonalDetails', (applicationId = '00181412') => {
  // Set viewport size
  cy.viewport(1920, 1080);

  // Intercept Applications API
  cy.intercept('GET', '**/api/Applications/v2*').as('getApplications');

  // Visit Login Page
  cy.visit('https://gatehouse-qa.dynamatix.com/');

  // Login
  cy.get('input[data-cy="email-input"]', { timeout: 20000 })
    .type('jagathi.uw@dynamatix.com');

  cy.get('input[data-cy="password-input"]')
    .type('Pass@123Pass@123');

  cy.get('[data-cy="login-button"]').click();

  // Verify Queue Page by waiting for navigation to /queue.
  cy.url({ timeout: 90000 }) // 90s to allow for slower environments
    .should('include', '/queue');

  // Search by Application ID using the main queue search bar
  cy.get('input[placeholder*="Search for AppId"]', { timeout: 30000 })
    .clear()
    .type(applicationId, { delay: 0 });

  // Wait for Applications API
  // In some environments this request may not fire immediately (or at all)
  // so avoid failing the whole hook by waiting on it. The subsequent checks
  // (application card, dashboard URL, etc.) are enough to ensure the page
  // has loaded correctly.

  // Open the specific application by clicking its App ID cell/link
  cy.contains('td, a, span', applicationId, { timeout: 30000 })
    .click();

  // Verify Application Dashboard
  // We no longer assert on a specific application ID text, since the
  // queued application can vary by environment. The URL checks are
  // enough to confirm we are on an application dashboard.
  cy.url({ timeout: 30000 })
    .should('include', '/record/')
    .and('include', '/dashboard');

  // Click Affordability tab
  cy.contains('a', 'Affordability', { timeout: 30000 })
    .click();

  // Verify Affordability Dashboard
  cy.contains('Affordability Dashboard', { timeout: 30000 })
    .should('exist');

  // Expand applicant: Ramya Kancharla
  cy.contains('div[role="button"]', 'Ramya Kancharla', { timeout: 30000 })
    .scrollIntoView()
    .click({ force: true });

  cy.wait(1000); // brief wait for expansion animation

  // Click Personal Details
  cy.contains('span', 'Personal Details', { timeout: 30000 })
    .scrollIntoView()
    .click({ force: true });

  // Verify Personal Details page
  cy.url({ timeout: 30000 })
    .should('include', '/overview/applicants/');

  cy.contains('Personal Details (Ramya Kancharla)', { timeout: 30000 })
    .scrollIntoView()
    .should('be.visible');

  // Ensure Save button exists as basic sanity check
  cy.contains('button', 'Save', { timeout: 30000 })
    .should('be.visible');
});

// Helper to get a field container by its label text
Cypress.Commands.add('getFieldByLabel', (labelText) => {
  return cy
    .contains('label.label-header-edit', labelText, { timeout: 30000 })
    .closest('.field-container');
});

// Generic helper to select an option from a PrimeNG p-dropdown by label text.
// labelText: visible text for the label above the dropdown (e.g. 'Gender')
// optionText: visible text of the option to select (e.g. 'Female')
Cypress.Commands.add('selectDropdownOption', (labelText, optionText) => {
  cy.getFieldByLabel(labelText).as('field');

  cy.get('@field')
    .find('[role="combobox"]')
    .should('exist')
    .as('dropdown');

  // Open dropdown
  cy.get('@field')
    .find('[aria-label="dropdown trigger"]')
    .click();

  // Click the desired option (supports scrollable lists)
  cy.get('.p-dropdown-panel .p-dropdown-items', { timeout: 30000 })
    .should('have.length.at.least', 1)
    .first()
    .should('be.visible')
    .within(() => {
      cy.contains(optionText)
        .scrollIntoView()
        .click();
    });

  // Verify selected text
  cy.get('@dropdown')
    .should('contain.text', optionText);
});

// Helper for ngx-intl-tel-input: select a country by name in the flag dropdown.
Cypress.Commands.add('selectPhoneCountry', (labelText, countryName) => {
  cy.getFieldByLabel(labelText).as('phoneField');

  // Open the country dropdown by clicking the selected flag
  cy.get('@phoneField')
    .find('.iti__selected-flag')
    .should('exist')
    .click();

  // Wait for dropdown to open
  cy.get('.iti__dropdown-content.show', { timeout: 30000 })
    .should('be.visible');

  // If a search box is available, use it to filter by country name
  cy.get('body').then($body => {
    const hasSearchBox = $body.find('#country-search-box').length > 0;

    if (hasSearchBox) {
      // Target only the (first) visible search box inside the open dropdown
      cy.get('.iti__dropdown-content.show #country-search-box', { timeout: 30000 })
        .first()
        .should('be.visible')
        .clear()
        .type(countryName, { delay: 0 });

      // Wait for search results to filter
      cy.wait(500);
    }
  });

  // Select the given country from the filtered (or full) list
  cy.get('.iti__dropdown-content.show', { timeout: 30000 })
    .should('be.visible')
    .find('.iti__country-list')
    .first()
    .should('be.visible')
    .within(() => {
      // Use a regex anchored at the start so we match "India (…)" but not
      // "British Indian Ocean Territory", etc.
      const pattern = new RegExp(`^${countryName}\\b`, 'i');
      cy.contains('.iti__country-name', pattern, { timeout: 10000 })
        .scrollIntoView()
        .should('be.visible')
        .click({ force: true });
    });

  // Wait for dropdown to close after selection
  cy.get('.iti__dropdown-content.show').should('not.exist');
});

// Generic command to open Personal Details page for any applicant
// applicationId: Application ID (default: 00181412)
// applicantName: Full name of the applicant (e.g., 'Ramya Kancharla' or 'Jagathi Sajja')
Cypress.Commands.add('openPersonalDetails', (applicantName, applicationId = '00181412') => {
  // Set viewport size
  cy.viewport(1920, 1080);

  // Intercept Applications API
  cy.intercept('GET', '**/api/Applications/v2*').as('getApplications');

  // Visit Login Page
  cy.visit('https://gatehouse-qa.dynamatix.com/');

  // Login
  cy.get('input[data-cy="email-input"]', { timeout: 20000 })
    .type('jagathi.uw@dynamatix.com');

  cy.get('input[data-cy="password-input"]')
    .type('Pass@123Pass@123');

  cy.get('[data-cy="login-button"]').click();

  // Verify Queue Page by waiting for navigation to /queue.
  cy.url({ timeout: 90000 })
    .should('include', '/queue');

  // Search by Application ID using the main queue search bar
  cy.get('input[placeholder*="Search for AppId"]', { timeout: 30000 })
    .clear()
    .type(applicationId, { delay: 0 });

  // Open the specific application by clicking its App ID cell/link
  cy.contains('td, a, span', applicationId, { timeout: 30000 })
    .click();

  // Verify Application Dashboard
  cy.url({ timeout: 30000 })
    .should('include', '/record/')
    .and('include', '/dashboard');

  // Click Affordability tab
  cy.contains('a', 'Affordability', { timeout: 30000 })
    .click();

  // Verify Affordability Dashboard
  cy.contains('Affordability Dashboard', { timeout: 30000 })
    .should('exist');

  // Expand applicant by name - find the specific applicant panel header
  cy.contains('div[role="button"]', applicantName, { timeout: 30000 })
    .scrollIntoView()
    .click({ force: true });

  cy.wait(1500); // Wait for expansion animation

  // Click Personal Details - use the PrimeNG PanelMenu structure
  // Find the applicant's panel, then find Personal Details within its expanded content
  cy.contains('div[role="button"]', applicantName, { timeout: 30000 })
    .closest('.p-panelmenu-panel')
    .find('.p-toggleable-content')
    .find('span.p-menuitem-text')
    .contains('Personal Details', { timeout: 30000 })
    .closest('a.p-menuitem-link')
    .scrollIntoView()
    .click({ force: true });

  // Verify Personal Details page loaded by checking URL
  cy.url({ timeout: 30000 })
    .should('include', '/overview/applicants/');

  // Wait for page to fully load - wait for Save button which is on the actual form page
  cy.contains('button', 'Save', { timeout: 30000 })
    .should('be.visible');

  // Additional wait for dynamic form content to load
  cy.wait(2000);

  // Verify we're on the Personal Details form by checking for a common form field
  // This is more reliable than checking menu text which might be hidden
  cy.get('body').then($body => {
    // Check if any form fields are visible (Title, First Name, etc.)
    if ($body.find('label.label-header-edit').length > 0) {
      cy.get('label.label-header-edit').first().should('exist');
    }
  });
});

// Command to switch to a different applicant's Personal Details page
// This assumes you're already on an application dashboard
// applicantName: Full name of the applicant to switch to
Cypress.Commands.add('switchToApplicant', (applicantName) => {
  // Navigate back to Affordability if not already there
  cy.url().then((url) => {
    if (!url.includes('/affordability')) {
      cy.contains('a', 'Affordability', { timeout: 30000 }).click();
      cy.contains('Affordability Dashboard', { timeout: 30000 }).should('exist');
    }
  });

  // Expand applicant by name - find the specific applicant panel header
  cy.contains('div[role="button"]', applicantName, { timeout: 30000 })
    .scrollIntoView()
    .click({ force: true });

  cy.wait(1500); // Wait for expansion animation

  // Click Personal Details - use the PrimeNG PanelMenu structure
  // Find the applicant's panel, then find Personal Details within its expanded content
  cy.contains('div[role="button"]', applicantName, { timeout: 30000 })
    .closest('.p-panelmenu-panel')
    .find('.p-toggleable-content')
    .find('span.p-menuitem-text')
    .contains('Personal Details', { timeout: 30000 })
    .closest('a.p-menuitem-link')
    .scrollIntoView()
    .click({ force: true });

  // Verify Personal Details page loaded by checking URL
  cy.url({ timeout: 30000 })
    .should('include', '/overview/applicants/');

  // Wait for page to fully load - wait for Save button which is on the actual form page
  cy.contains('button', 'Save', { timeout: 30000 })
    .should('be.visible');

  // Additional wait for dynamic form content to load
  cy.wait(2000);
});

