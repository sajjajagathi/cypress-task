# Cypress Automation Framework

A comprehensive end-to-end testing framework for the Personal Details form using Cypress with Page Object Model (POM) pattern.

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Setup Instructions](#setup-instructions)
- [Running Tests](#running-tests)
- [Page Object Model](#page-object-model)
- [Test Structure](#test-structure)
- [Configuration](#configuration)
- [Assumptions and Limitations](#assumptions-and-limitations)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

This automation framework is designed to test the Personal Details form for application management. The framework follows the Page Object Model (POM) design pattern for better maintainability, reusability, and scalability.

### Key Features

- **Page Object Model**: Organized page objects for better code maintainability
- **Custom Commands**: Reusable Cypress commands for common operations
- **Multi-Applicant Testing**: Tests support multiple applicants (Ramya Kancharla and Jagathi Sajja)
- **Comprehensive Test Coverage**: Tests for all form fields, validations, and user interactions
- **Dynamic Form Handling**: Tests handle dynamic accordions and conditional fields
- **Cross-browser Support**: Ready for testing across different browsers

## 📁 Project Structure

```
cypress/
├── cypress/
│   ├── e2e/
│   │   ├── assesement/
│   │   │   ├── automation.cy.js          # Original test file
│   │   │   └── personalDetails.spec.cy.js # POM-based test file
│   │   └── pages/                         # Page Object Model classes
│   │       └── PersonalDetailsPage.js
│   ├── fixtures/                          # Test data files
│   │   └── example.json
│   ├── support/                           # Support files and custom commands
│   │   ├── commands.js                    # Custom Cypress commands
│   │   └── e2e.js                         # Global configuration
│   └── screenshots/                       # Screenshots on test failures
├── cypress.config.js                      # Cypress configuration
├── package.json                           # Project dependencies
└── README.md                              # This file
```

## 🔧 Prerequisites

Before setting up the project, ensure you have the following installed:

- **Node.js**: Version 14.x or higher ([Download](https://nodejs.org/))
- **npm**: Comes with Node.js (version 6.x or higher)
- **Git**: For cloning the repository ([Download](https://git-scm.com/))

## 🚀 Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd cypress
```

### 2. Install Dependencies

```bash
npm install
```

This will install Cypress and all required dependencies as specified in `package.json`.

### 3. Verify Installation

```bash
npx cypress verify
```

You should see a success message confirming Cypress is installed correctly.

## ▶️ Running Tests

### Open Cypress Test Runner (Interactive Mode)

```bash
npm run cypress:open
```

This opens the Cypress Test Runner GUI where you can:
- Select and run individual test files
- Watch tests execute in real-time
- Debug tests with time-travel debugging
- View test results and screenshots

### Run Tests in Headless Mode (CI/CD)

```bash
npm run cypress:run
```

Runs all tests in headless mode (no browser GUI). Ideal for:
- Continuous Integration pipelines
- Automated test execution
- Quick test runs

### Run Specific Test File

```bash
# Run POM-based test
npx cypress run --spec "cypress/e2e/assesement/personalDetails.spec.cy.js"

# Run original test
npx cypress run --spec "cypress/e2e/assesement/automation.cy.js"
```

### Run Tests in Specific Browser

```bash
# Chrome
npx cypress run --browser chrome

# Firefox
npx cypress run --browser firefox

# Edge
npx cypress run --browser edge
```

## 📄 Page Object Model

The framework uses the Page Object Model pattern to separate test logic from page-specific code.

### PersonalDetailsPage

Located at `cypress/pages/PersonalDetailsPage.js`, this class contains:

- **Selectors**: Page element selectors
- **Helper Methods**: Reusable methods for common operations
  - `getFieldByLabel()`: Get form field by label text
  - `selectDropdownOption()`: Select option from dropdown
  - `fillInputField()`: Fill text input fields
  - `fillDateField()`: Fill date fields
  - `fillPhoneNumber()`: Fill phone number with country selection
  - `setToggleButton()`: Set toggle buttons (Yes/No)
  - `expandAccordion()`: Expand accordion sections
  - `fillAddressFields()`: Fill complete address forms
  - `setMarketingPreference()`: Set marketing preferences

### Usage Example

```javascript
const PersonalDetailsPage = require('../../pages/PersonalDetailsPage');

// Example 1: Testing for a specific applicant
describe('Personal Details Tests - Ramya Kancharla', () => {
  let personalDetailsPage;

  before(() => {
    cy.openPersonalDetails('Ramya Kancharla', '00181412');
    personalDetailsPage = new PersonalDetailsPage();
  });

  it('should fill form fields', () => {
    personalDetailsPage.selectDropdownOption('Gender', 'Female');
    personalDetailsPage.fillInputField('First and Middle Name(s)', 'Ramya');
  });
});

// Example 2: Testing for multiple applicants
describe('Personal Details Tests - Jagathi Sajja', () => {
  let personalDetailsPage;

  before(() => {
    cy.openPersonalDetails('Jagathi Sajja', '00181412');
    personalDetailsPage = new PersonalDetailsPage();
  });

  it('should fill form fields', () => {
    personalDetailsPage.selectDropdownOption('Gender', 'Female');
    personalDetailsPage.fillInputField('First and Middle Name(s)', 'Jagathi');
  });
});
```

## 🧪 Test Structure

### Test Files

1. **automation.cy.js**: Comprehensive test file with all test cases covering:
   - **First Applicant**: Ramya Kancharla (Application 00181412)
   - **Second Applicant**: Jagathi Sajja (Application 00181412)
   - Both test suites follow the same test case structure (PD_TC_001 through PD_TC_125)
2. **personalDetails.spec.cy.js**: Refactored test file using Page Object Model (single applicant)

### Test Coverage

The test suite covers:

- ✅ Basic form field validations
- ✅ Dropdown selections
- ✅ Date picker interactions
- ✅ Phone number with country selection (United Kingdom)
- ✅ Toggle button interactions
- ✅ Accordion expansions
- ✅ Dynamic form fields (conditional fields)
- ✅ Address form filling (Current, Previous Address 1, Previous Address 2, Correspondence)
- ✅ Marketing preferences (Email, Post, Telephone, Text Message)
- ✅ Form validation messages
- ✅ Required field validations
- ✅ Multi-applicant testing (same test cases for different applicants)

## ⚙️ Configuration

### Cypress Configuration (`cypress.config.js`)

Key configuration settings:

- **testIsolation**: `false` - Allows state to persist between tests in the same spec
- **pageLoadTimeout**: `120000` - 2 minutes timeout for page loads
- **experimentalStudio**: `true` - Enables Cypress Studio for test recording

### Custom Commands (`cypress/support/commands.js`)

The framework includes custom commands:

- `cy.openRamyaPersonalDetails(applicationId)`: Navigate to Personal Details page for Ramya Kancharla (legacy command)
- `cy.openPersonalDetails(applicantName, applicationId)`: **Generic command** to navigate to Personal Details page for any applicant
  - Parameters:
    - `applicantName`: Full name of the applicant (e.g., 'Ramya Kancharla', 'Jagathi Sajja')
    - `applicationId`: Application ID (default: '00181412')
- `cy.switchToApplicant(applicantName)`: Switch to a different applicant's Personal Details page (when already on the dashboard)
- `cy.getFieldByLabel(labelText)`: Get form field by label
- `cy.selectDropdownOption(labelText, optionText)`: Select dropdown option
- `cy.selectPhoneCountry(labelText, countryName)`: Select phone country

## ⚠️ Assumptions and Limitations

### Assumptions

1. **Application Access**: 
   - Valid login credentials are required (jagathi.uw@dynamatix.com / Pass@123Pass@123)
   - Application ID `00181412` exists in the system
   - User has appropriate permissions to access Personal Details
   - Both applicants (Ramya Kancharla and Jagathi Sajja) exist in the application

2. **Test Data**:
   - Test data is specific to each applicant:
     - **Ramya Kancharla**: First Name "Ramya", Last Name "Kancharla"
     - **Jagathi Sajja**: First Name "Jagathi", Last Name "Sajja"
   - Application must be in a state that allows editing
   - Phone number country selection defaults to "United Kingdom" (application limitation)

3. **Environment**:
   - Tests run against QA environment: `https://gatehouse-qa.dynamatix.com/`
   - Network connectivity is stable
   - Application is accessible and responsive

4. **Browser**:
   - Tests are optimized for Chrome browser
   - Viewport size: 1920x1080

5. **Test Structure**:
   - Each applicant has a separate `describe` block with identical test cases
   - Test case IDs (PD_TC_001 through PD_TC_125) are mapped to `it` blocks
   - Tests run sequentially within each describe block

### Limitations

1. **Test Isolation**: 
   - `testIsolation: false` means tests in the same spec share state
   - Tests must run in sequence within the same spec file
   - Cannot run individual tests in isolation

2. **Hardcoded Values**:
   - Some test data is hardcoded (applicant names, application ID)
   - Phone numbers and addresses are test-specific
   - Phone country selection is limited to "United Kingdom" due to application constraints

3. **Dynamic Content**:
   - Some fields appear conditionally based on previous selections
   - Tests assume specific form states
   - Page title format may vary (tests use flexible selectors)

4. **Timing**:
   - Some waits are hardcoded (cy.wait()) which may need adjustment based on network speed
   - Page load times may vary
   - Dynamic content loading may require additional waits

5. **Environment Specific**:
   - Tests are configured for QA environment
   - Production environment may require different configurations

6. **Multi-Applicant Testing**:
   - Each applicant requires a separate `describe` block
   - Test data must be updated for each applicant
   - Cannot switch between applicants within the same test suite (requires separate describe blocks)

## 🔍 Troubleshooting

### Common Issues

#### 1. Tests Fail with Timeout Errors

**Solution**: Increase timeout values in `cypress.config.js` or add explicit waits

```javascript
cy.get('.element', { timeout: 30000 }).should('be.visible');
```

#### 2. Element Not Found

**Solution**: 
- Check if the element selector is correct
- Verify the element is visible (not hidden by CSS)
- Add explicit waits before interacting

#### 3. Dropdown Not Opening

**Solution**:
- Ensure the dropdown trigger is clicked
- Wait for dropdown panel to be visible
- Check for z-index or overlay issues

#### 4. Phone Country Selection Not Working

**Solution**:
- Verify the country name matches exactly (currently limited to "United Kingdom")
- Check if search box is available
- Add explicit waits after typing in search box
- Note: Application may not support all countries - use "United Kingdom" for reliable testing

#### 5. Accordion Not Expanding

**Solution**:
- Check if accordion is already expanded
- Verify the accordion header selector
- Add explicit wait after clicking

#### 6. Page Title Not Found (Multi-Applicant Tests)

**Solution**:
- The test uses `h3.card-title-wrapper.m-0` selector for page title verification
- If title format changes, update the selector in the test
- Tests check for both "Personal Details" text and applicant name
- Ensure page has fully loaded before title check (Save button visible)

### Debug Tips

1. **Use Cypress Test Runner**: Run tests in interactive mode to see what's happening
2. **Add Screenshots**: Cypress automatically takes screenshots on failures
3. **Check Console**: Open browser DevTools to see console errors
4. **Increase Timeouts**: For slow environments, increase timeout values
5. **Use `.debug()`**: Add `cy.debug()` to pause execution and inspect state

## 📝 Best Practices

1. **Use Page Objects**: Always use page objects for better maintainability
2. **Meaningful Test Names**: Use descriptive test names with test case IDs (e.g., `PD_TC_001–PD_TC_002: opens Personal Details page successfully`)
3. **Wait for Elements**: Always wait for elements before interacting
4. **Avoid Hard Waits**: Use Cypress commands instead of `cy.wait()` when possible
5. **Keep Tests Independent**: While testIsolation is false, try to keep tests independent
6. **Clean Up**: Clear inputs before typing new values
7. **Verify Actions**: Always verify that actions completed successfully
8. **Multi-Applicant Testing**: When adding tests for new applicants, duplicate the entire describe block and update test data
9. **Use Generic Commands**: Prefer `cy.openPersonalDetails(applicantName, applicationId)` over applicant-specific commands
10. **Chain Commands**: Compress command chains where appropriate to reduce line count while maintaining readability

## 🤝 Contributing

When adding new tests or features:

1. Follow the Page Object Model pattern
2. Add new methods to page objects, not directly in tests
3. Update this README with new features
4. Ensure all tests pass before committing
5. Use meaningful commit messages
6. When adding a new applicant:
   - Create a new `describe` block with the applicant name
   - Use `cy.openPersonalDetails(applicantName, applicationId)` in the `before()` hook
   - Update all test data to match the new applicant
   - Maintain the same test case structure and IDs
7. Map test case IDs to `it` blocks for traceability

## 📞 Support

For issues or questions:
- Check the [Cypress Documentation](https://docs.cypress.io/)
- Review test logs and screenshots
- Check the troubleshooting section above

## 📄 License

This project is for internal use only.

---

## 📊 Test Case Mapping

The test suite includes comprehensive test cases mapped to `it` blocks:

- **PD_TC_001–PD_TC_002**: Page load verification
- **PD_TC_003–PD_TC_007**: Title dropdown validation
- **PD_TC_008–PD_TC_013**: First and Middle Name(s) field validation
- **PD_TC_014–PD_TC_018**: Last Name field validation
- **PD_TC_019–PD_TC_024**: Date of Birth field validation
- **PD_TC_025–PD_TC_030**: Gender dropdown validation
- **PD_TC_031–PD_TC_036**: Marital Status dropdown validation
- **PD_TC_037–PD_TC_042**: Nationality dropdown validation
- **PD_TC_043–PD_TC_050**: Home Phone Number field validation
- **PD_TC_051–PD_TC_054**: Mobile Phone Number field validation (United Kingdom)
- **PD_TC_055–PD_TC_060**: Email Address field validation
- **PD_TC_061–PD_TC_070**: Current Address fields validation
- **PD_TC_071–PD_TC_080**: Previous Address 1 fields validation
- **PD_TC_081–PD_TC_090**: Previous Address 2 fields validation (conditional)
- **PD_TC_091–PD_TC_100**: Correspondence Address fields validation (conditional)
- **PD_TC_101–PD_TC_117**: Additional form validations and interactions
- **PD_TC_118–PD_TC_125**: Marketing Preferences accordion and toggles

All test cases are documented in `TEST_CASES.csv` with detailed steps, test data, and expected results.

---

**Last Updated**: December 2024
**Cypress Version**: 15.7.1
**Node Version**: 14.x+
**Tested Applicants**: Ramya Kancharla, Jagathi Sajja

