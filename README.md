# InvenTree Test Automation Suite with Intelligent Agents

🤖 **Agent-Driven Test Automation** for [InvenTree](https://demo.inventree.org/) - An open-source inventory management system.

This project features an **intelligent two-agent system** that automates test case creation and automation code generation from user story requirements.

---

## 🎯 Project Purpose

This intelligent test automation platform transforms **user story requirements** into **production-ready test automation code** through two specialized agents:

1. **📝 Test Architect Agent** (`@test-case-architect`)
   - Accepts user story details and acceptance criteria
   - Generates comprehensive test case specifications
   - Creates both UI and API test scenarios
   - Validates test scenarios before code generation

2. **🤖 Automation QA Agent** (`@aqa-master-agent`)
   - Accepts test cases and specifications
   - Generates production-ready automation code
   - Creates Page Object Models for UI tests
   - Produces API test scripts with proper fixtures
   - Enforces code quality and reusability standards

---

## 🌟 Key Features

### Intelligent Test Generation
- ✅ **Natural Language Input** - Describe requirements in plain text
- ✅ **UI & API Test Generation** - Automatic UI and API test creation
- ✅ **Page Object Model** - Auto-generated POM with selectors
- ✅ **Quality Enforcement** - Built-in reusability scanning and consolidation
- ✅ **Test Artifacts** - Comprehensive test reports and documentation

### Agent-Based Architecture
- ✅ **3-Phase Workflow** - Discovery → Autonomous Generation → Validation
- ✅ **Approval Checkpoints** - User review points for quality control
- ✅ **Error Handling** - Halt-on-failure with clear error messages
- ✅ **Code Reusability** - Automatic detection and prevention of duplicate tests

### Comprehensive Reporting
- ✅ **HTML Reports** - Detailed test execution results
- ✅ **JSON & JUnit Reports** - CI/CD compatible formats
- ✅ **Video & Screenshots** - Captured on failure for debugging
- ✅ **Trace Files** - Full test execution traces for analysis

---

## 📊 Two-Agent Workflow

```
┌─────────────────────────────────────────────┐
│  User Story / Requirements                  │
│  (Feature description + Acceptance Criteria)│
└──────────────┬──────────────────────────────┘
               │
               ▼
        ┌──────────────────┐
        │ Test Architect   │
        │     Agent        │
        └────────┬─────────┘
                 │
          ✓ Scenario Generation
          ✓ Test Case Creation
          ✓ Test Step Definition
                 │
                 ▼
    ┌────────────────────────────┐
    │ Test Specifications Ready  │
    │ • Happy Path Scenarios     │
    │ • Error Path Scenarios     │
    │ • Edge Case Scenarios      │
    └────────────┬───────────────┘
                 │ [USER APPROVAL]
                 ▼
        ┌──────────────────┐
        │   AQA Master     │
        │     Agent        │
        └────────┬─────────┘
                 │
          ✓ Page Object Generation
          ✓ Test Step Creation
          ✓ Test Class Assembly
          ✓ Code Quality Validation
                 │
                 ▼
    ┌────────────────────────────┐
    │  Production Test Code      │
    │  • UI Test Files           │
    │  • API Test Files          │
    │  • Page Objects            │
    │  • Test Fixtures           │
    └────────────┬───────────────┘
                 │ [USER APPROVAL]
                 ▼
    ┌────────────────────────────┐
    │  Ready-to-Run Test Suite   │
    │  Tests Committed to Repo   │
    └────────────────────────────┘
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ ([Download](https://nodejs.org/))
- npm or yarn package manager
- Git (for version control)
- Playwright browsers

### Installation

1. **Clone the project**
   ```bash
   git clone https://git.epam.com/mohit_upadhyay/manual-and-automation-assistant-agent.git
   cd InvenTree
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install
   ```

4. **Setup environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your InvenTree credentials
   ```

---

## 🤖 Using the Agents

### Step 1: Define Your Test Requirements

Prepare your test requirements in one of these formats:

**Format Option A: User Story (Markdown)**
```markdown
# Feature: User Login with 2FA

## Scenario: User logs in successfully with 2FA
**Preconditions**: User has 2FA enabled, valid credentials known

**Given**: User is on login page
**When**: User enters email and password
**And**: User enters 2FA code from authenticator
**Then**: User is redirected to dashboard

**Test Data**:
- Email: qa@example.com
- Password: SecurePass123!
- 2FA Code: 123456
```

**Format Option B: JIRA Ticket Link**
```
PROJ-1234: https://jira.com/browse/PROJ-1234
```

**Format Option C: Excel/CSV**
```
Feature | Scenario | Steps | Expected Result | Priority
User Login | Valid credentials | Enter email, password, click login | Dashboard loads | Critical
```

### Step 2: Test Architect Agent - Generate Test Specifications

The **Test Architect Agent** analyzes your requirements and generates test cases:

```bash
# Start the Test Architect Agent
# Provide your user story when prompted

@test-case-architect-agent

# Input your requirement:
```
Feature: User Login Functionality
User Story: As a user, I want to log in with email and password
Acceptance Criteria:
  1. Valid credentials grant access
  2. Invalid credentials show error
  3. Account locks after 5 failed attempts
```
```

**Agent Output**:
- 📋 Structured test scenarios
- ✅ Happy path test cases
- ⚠️ Error path test cases  
- 🔍 Edge case scenarios
- 📊 Test case summary report

**Review Point**: User approves generated test specifications

### Step 3: Automation QA Agent - Generate Automation Code

The **AQA Master Agent** transforms test specifications into production automation code:

```bash
# Start the AQA Master Agent
@aqa-master-agent

# Provide approved test specifications
# Agent generates:
#   - Page Object Models
#   - Test Step Definitions
#   - Test Classes
#   - Configuration Files
```

**Agent Execution (3 Phases)**:

**Phase I: Scenario Discovery** (Stages 1-3)
- Input Detection
- Content Retrieval
- Scenario Generation
- ✅ **User Approval Required**

**Phase II: Autonomous Execution** (Stages 4-7)
- Input Analysis
- Page Object Generation  
- Step Definition Generation
- Test Class Assembly

**Phase III: Script Assembly & Review** (Stages 8-10)
- Repository Organization
- Cross-File Refinement
- Final Validation
- ✅ **User Approval Required** (Commit to repo)

**Agent Output**:
```
tests/
├── ui/
│   ├── login.spec.js
│   ├── pageObjects/
│   │   ├── LoginPage.js
│   │   └── DashboardPage.js
│   └── fixtures/
│       └── loginTestData.js
├── api/
│   ├── users.api.spec.js
│   └── fixtures/
│       └── userPayloads.js
└── utils/
    └── helpers.js
```

---

## 📋 Agent Instruction Files

The agents follow detailed instruction files to ensure quality:

- **[Class Responsibility Rules](.github/instructions/class-responsibility-rules.instructions.md)** - SRP enforcement
- **[Code Reusability Scanner](.github/instructions/code-reusability-scanner.instructions.md)** - Duplication detection
- **[Test Consolidation](.github/instructions/test-consolidation.instructions.md)** - ⭐ Reusability-first culture
- **[HTML Element Identification](.github/instructions/html-element-identification.instructions.md)** - Selector strategy
- **[Input Detection](.github/instructions/input-detection.instructions.md)** - Requirement parsing
- **[Scenario Generator](.github/instructions/scenario-generator.instructions.md)** - Test scenario creation
- **[Test Script Creator](.github/instructions/test-script-creator.instructions.md)** - Code generation
- **[Test Step Creator](.github/instructions/test-step-creator.instructions.md)** - Atomic step definition
- **[Page Object Creator](.github/instructions/page-object-creator.instructions.md)** - POM generation

---

## ▶️ Running Generated Tests

Once test code is generated and committed, run them with standard Playwright commands:

### Run All Tests
```bash
npm test
```

### Run UI Tests Only
```bash
npm run test:ui
```

### Run API Tests Only
```bash
npm run test:api
```

### Run Smoke Tests (Quick Health Check)
```bash
npm run test:smoke
# Runs tests tagged @smoke
```

### Run Regression Tests
```bash
npm run test:regression
# Runs tests tagged @regression
```

### Run Critical Priority Tests
```bash
npm run test:critical
# Runs tests tagged @critical
```

### Run with Browser Visible (Headed Mode)
```bash
npm run test:headed
```

### Debug a Failing Test
```bash
npm run test:debug
# Opens Playwright Inspector
```

### View Test Report
```bash
npm run test:report
# Opens HTML report in browser
```

### Run Specific Test File
```bash
npx playwright test tests/ui/login.spec.js --headed
```

### Run Tests Matching Pattern
```bash
npx playwright test --grep "login"
# Runs all tests matching "login"
```

---

## 🔧 MCP Configuration

The project includes Model Context Protocol (MCP) configuration for seamless agent integration:

### MCP Tools Available
- **playwright-run-tests** - Execute test suite
- **playwright-debug-test** - Debug single test
- **playwright-generate-report** - Create HTML report
- **playwright-validate-selectors** - Check selector validity
- **playwright-create-test** - Generate new test
- **playwright-analyze-failures** - Troubleshoot failures

### Using MCP Commands
```bash
# Validate all page selectors
node scripts/validateSelectors.js --url=http://localhost:8000

# Generate test from requirement
node scripts/generateTest.js --requirement="Feature name" --type=ui

# Show available commands
npm run help
```

See [MCP Configuration Guide](MCP-CONFIGURATION.md) for complete details.

---

## 📦 Project Structure

```
InvenTree/
├── .github/
│   ├── agents/
│   │   └── aqa-master.agent.md                    # Main AQA orchestrator agent
│   └── instructions/                              # Agent instruction files
│       ├── class-responsibility-rules.instructions.md
│       ├── code-reusability-scanner.instructions.md
│       ├── test-consolidation.instructions.md
│       ├── html-element-identification.instructions.md
│       ├── input-detection.instructions.md
│       ├── scenario-generator.instructions.md
│       ├── test-script-creator.instructions.md
│       ├── test-step-creator.instructions.md
│       └── page-object-creator.instructions.md
│
├── tests/
│   ├── ui/
│   │   ├── pageObjects/
│   │   │   ├── BasePage.js                        # Base page object
│   │   │   ├── LoginPage.js                       # Auto-generated page objects
│   │   │   └── DashboardPage.js
│   │   ├── fixtures/
│   │   │   └── loginTestData.js                   # Test data
│   │   ├── login.spec.js                          # Auto-generated UI tests
│   │   └── dashboard.spec.js
│   │
│   ├── api/
│   │   ├── fixtures/
│   │   │   └── userPayloads.js                    # API payloads
│   │   ├── users.api.spec.js                      # Auto-generated API tests
│   │   └── parts.api.spec.js
│   │
│   └── fixtures/
│       └── testConfig.js                          # Shared test configuration
│
├── utils/
│   ├── apiHelper.js                               # API utilities
│   ├── testDataGenerator.js                       # Data generation
│   └── waitHelpers.js                             # Wait utilities
│
├── scripts/
│   ├── validateSelectors.js                       # MCP tool: Selector validation
│   └── generateTest.js                            # MCP tool: Test generation
│
├── config/
│   └── testConfig.js                              # Test configuration
│
├── .mcp.json                                      # MCP configuration
├── playwright.config.js                          # Playwright config
├── package.json                                  # Dependencies & scripts
├── .env.example                                  # Environment template
├── MCP-CONFIGURATION.md                          # MCP usage guide
└── README.md                                     # This file
```

---

## 🏷️ Test Tags

Tests are organized with tags for flexible execution:

- `@smoke` - Quick smoke tests for critical paths
- `@regression` - Comprehensive regression test suite
- `@critical` - Critical business functionality
- `@ui` - UI-specific tests
- `@api` - API-specific tests
- `@functional` - Functional requirement tests
- `@security` - Security-related tests
- `@performance` - Performance tests

### Run Tests by Tag
```bash
# Run only smoke tests
npx playwright test --grep @smoke

# Run critical tests
npx playwright test --grep @critical

# Run tests excluding slow tests
npx playwright test --grep-invert @slow
```

---

## 🏗️ Agent-Generated Code Quality

The AQA Master Agent enforces strict quality standards:

### ✅ Quality Checks Applied

1. **Single Responsibility Principle (SRP)**
   - Each test class focuses on one feature/responsibility
   - Methods are concise and focused
   - No mixed concerns

2. **Code Reusability**
   - Automatic detection of duplicate code
   - Consolidation of similar test logic
   - Sharing of common helpers and utilities

3. **Test Consolidation** ⭐ **CRITICAL**
   - Existing tests checked before creating new ones
   - Related test steps merged into cohesive tests
   - New tests created only when necessary

4. **Selector Strategy**
   - Test IDs preferred over CSS selectors
   - ARIA labels for accessibility
   - Robust selectors that prevent brittle tests

5. **Page Object Model**
   - Proper abstraction of UI elements
   - Reusable action methods
   - Clear separation of concerns

---

## 🔐 Environment Configuration

### Create `.env` File

```bash
cp .env.example .env
```

### Configure Environment Variables

```env
# Application Configuration
BASE_URL=https://demo.inventree.org/
API_BASE_URL=https://demo.inventree.org/api/

# Test Credentials
TEST_USER=admin
TEST_PASSWORD=demo123
API_TOKEN=your-api-token-here

# Playwright Options
PLAYWRIGHT_RECORD=false
PLAYWRIGHT_HEADED=false
PLAYWRIGHT_SCREENSHOT=true
PLAYWRIGHT_VIDEO=false

# CI/CD Environment
CI=false
```

---

## 📊 Test Reports & Artifacts

### Report Formats Generated

**HTML Report** (Interactive)
```bash
npm run test:report
# Opens: playwright-report/index.html
```

**JSON Report** (Machine-readable)
```
test-results.json
- Test execution details
- Pass/fail statistics
- Duration metrics
```

**JUnit Report** (CI/CD compatible)
```
junit-results.xml
- For Jenkins, GitLab CI, GitHub Actions
```

### Artifacts Captured

- 📸 **Screenshots** - Captured on test failure
- 🎥 **Videos** - Full test execution recordings (on failure)
- 🔍 **Trace Files** - Step-by-step execution traces
- 📝 **Console Logs** - Browser console output

---

## 🛠️ Utilities & Helpers

### API Helper Utilities
```javascript
const apiHelper = require('../../utils/apiHelper');

// Authenticate
await apiHelper.authenticate(username, password);

// Make API calls
await apiHelper.get('/api/users');
await apiHelper.post('/api/users', userData);
await apiHelper.patch('/api/users/1', updates);

// Verify responses
apiHelper.expectStatus(response, 200);
apiHelper.expectProperty(response, 'data.id');
```

### Test Data Generator
```javascript
const { 
  generateUserData, 
  generateProductData 
} = require('../../utils/testDataGenerator');

const userData = generateUserData();
const productData = generateProductData();
```

---

## 🐛 Troubleshooting

### Test Failures

**Common Issues**:
1. Selector not found
   - Run: `node scripts/validateSelectors.js`
   - Update selector in page object

2. API authentication failed
   - Verify credentials in `.env`
   - Check API token validity
   - Ensure correct base URL

3. Timeout waiting for element
   - Increase timeout if necessary
   - Check application response time
   - Verify element visibility

### Debug Mode

```bash
# Interactive debugging with Playwright Inspector
npm run test:debug

# Run with detailed logging
npm test -- --verbose

# Run single test verbosely
npx playwright test tests/ui/login.spec.js --verbose
```

---

## 🔄 CI/CD Integration

### GitHub Actions Example

```yaml
name: Test Automation
on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npx playwright install
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-reports
          path: playwright-report/
```

### GitLab CI Example

```yaml
test:automation:
  image: mcr.microsoft.com/playwright:v1.40.0-jammy
  script:
    - npm ci
    - npx playwright install --with-deps
    - npm test
  artifacts:
    when: always
    paths:
      - playwright-report/
    reports:
      junit: junit-results.xml
```

---

## 📚 Quick Reference

| Task | Command |
|------|---------|
| Install dependencies | `npm install` |
| Install browsers | `npx playwright install` |
| Run all tests | `npm test` |
| Run UI tests | `npm run test:ui` |
| Run API tests | `npm run test:api` |
| Debug test | `npm run test:debug` |
| Show report | `npm run test:report` |
| Validate selectors | `node scripts/validateSelectors.js` |
| Generate new test | `node scripts/generateTest.js` |

---

## 📖 Documentation

- **[MCP Configuration](MCP-CONFIGURATION.md)** - Agent tools and commands
- **[Class Responsibility Rules](.github/instructions/class-responsibility-rules.instructions.md)** - Code design standards  
- **[Test Consolidation](.github/instructions/test-consolidation.instructions.md)** - Reusability practices
- **[Playwright Docs](https://playwright.dev)** - Official Playwright documentation

---

## 🤝 Contributing Guidelines

1. **Generate Tests Using Agents**
   - Provide requirement to Test Architect Agent
   - Review generated test specifications
   - Submit to AQA Master Agent for automation

2. **Quality Standards**
   - Follow Single Responsibility Principle
   - Maintain >80% code reusability
   - Use Page Object Model pattern
   - Apply proper test tagging

3. **Code Review**
   - Verify agent-generated code quality
   - Check selector robustness
   - Validate test independence
   - Ensure proper error handling

---

## 📄 License

MIT License - See LICENSE file for details

---

## 👥 Support & Contact

For issues or questions:

1. **Review Agent Documentation**
   - Check `.github/instructions/` directory
   - Review MCP configuration guide

2. **Debug Test Execution**
   - Use debug mode: `npm run test:debug`
   - Check console logs for errors
   - Review playwright-report in browser

3. **Validate Test Code**
   - Run: `node scripts/validateSelectors.js`
   - Check: `test-results.json` for details
   - Review: `playwright-report/`

4. **Report Issues**
   - Attach error messages and logs
   - Include reproduction steps
   - Share agent output/logs if applicable

---

**Last Updated**: April 14, 2026  
**Framework**: Playwright 1.40+  
**Agent System**: AQA Master Agent v1.0  
**Test Architect**: v1.0  
**Node Version Required**: 16+  
**License**: MIT
