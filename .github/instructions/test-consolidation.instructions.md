# Test Consolidation & Reusability Priority - CRITICAL

**Version**: 1.0  
**Applied By**: @aqa-master-agent (Stage 6, Stage 9)  
**Priority**: ⭐⭐⭐ CRITICAL  
**Status**: Active

---

## ⚠️ CRITICAL IMPORTANCE

This is the **HIGHEST PRIORITY** instruction file. It establishes the fundamental approach to test generation:

**🚫 NEVER create a new test case if an existing one can be reused or extended.**

---

## 🎯 Three-Tier Rule (ENFORCED)

### Tier 1: REUSABILITY FIRST ✓ (CHECK FIRST)
**Action**: Can an existing test be reused or parameterized?

```
Question: Does an existing test already cover this scenario?
├─ YES → Reuse this test
├─ NO → Can existing test be parameterized?
│   ├─ YES → Parameterize existing test
│   └─ NO → Continue to Tier 2
└─ Continue to next criterion
```

**When to Apply**:
- Before creating ANY new test
- Before generating test steps
- During test step composition

---

### Tier 2: CONSOLIDATION SECOND ✓ (IF REUSE NOT POSSIBLE)
**Action**: Can related steps be consolidated into one test?

```
Question: Are there related tests that can be consolidated?
├─ YES → Merge into cohesive test
├─ Should this be a single test with multiple assertions?
├─ Should this be parameterized with different data?
└─ Continue to next criterion
```

**When to Apply**:
- When creating similar test scenarios
- When step definitions are closely related
- During cross-file refinement

---

### Tier 3: CREATE NEW LAST ✗ (LAST RESORT)
**Action**: Only create new test if Tiers 1 & 2 don't apply.

```
Question: Nothing reusable or consolidatable?
├─ YES → Create new test
├─ Document WHY consolidation wasn't possible
├─ Include reference to similar tests
└─ Add comment explaining unique aspects
```

---

## 📊 Decision Tree

```
User Requirement: "Create test for user login with email"

        START
          ↓
    Is there a login test? 
          ↓
        YES ← Check existing tests
          ↓
    Does it cover email login?
      ├─ YES → REUSE (print: "Existing test covers this")
      │   └─ Done ✓
      └─ NO → Can it be parameterized for email?
          ├─ YES → PARAMETERIZE (extend existing)
          │   └─ Done ✓
          └─ NO → Continue

    Are there similar login tests?
      ├─ YES → Can they be consolidated?
      │   ├─ YES → CONSOLIDATE (merge into one)
      │   │   └─ Done ✓
      │   └─ NO → Continue
      └─ NO → Continue

    CREATE NEW test
      └─ Done (last resort)
```

---

## 🔍 Reusability Analysis Process

### Step 1: Check Existing Test Suite

```javascript
CHECK: Do existing tests cover the requirement?

Example Requirement: "Test login with valid email and password"

Existing Tests Found:
├─ LoginTest :: testValidLogin() 
│  └─ Covers: username/password login ← REUSABLE!
├─ LoginTest :: testInvalidPassword()
│  └─ Covers: error case
└─ LoginTest :: testAccountLocked()
   └─ Covers: locked account

Decision: REUSE testValidLogin
Action: Parameterize to include email as login method
```

### Step 2: Identify Parameterization Opportunities

```javascript
// BEFORE: Three separate tests
@test async testLoginWithUsername() { 
  await login('admin', 'password123'); 
}

@test async testLoginWithEmail() { 
  await login('admin@example.com', 'password123'); 
}

@test async testLoginWithPhone() { 
  await login('+1234567890', 'password123'); 
}

// AFTER: Parameterized test (CONSOLIDATION)
@test.each([
  { credential: 'admin', type: 'username' },
  { credential: 'admin@example.com', type: 'email' },
  { credential: '+1234567890', type: 'phone' }
])
async testLoginWithCredential(credential, type) {
  await login(credential, 'password123');
  expect(page.url()).toContain('/dashboard');
}
```

### Step 3: Check for Consolidation Opportunities

```javascript
// BEFORE: Related tests scattered
@test async testNewUserRegistration() { /* ... */ }
@test async testEmailVerification() { /* ... */ }
@test async testProfileCreation() { /* ... */ }

// These are closely related workflow steps
// Can they be one cohesive test?

// AFTER: Consolidated workflow test
@test async testCompleteUserOnboarding() {
  // Scenario 1: New user registration
  await signup('newuser@email.com', 'password123');
  
  // Scenario 2: Email verification
  await verifyEmail('newuser@email.com');
  
  // Scenario 3: Profile creation
  await createProfile('John Doe', 'USA');
  
  // Assertion: User fully onboarded
  expect(await dashboard.isVisible()).toBe(true);
}
```

---

## 📋 Reusability Checklist

Before creating a new test, verify all these:

```
REUSABILITY CHECKLIST
═════════════════════════════════════

Tier 1: REUSABILITY
□ Searched existing tests for similar scenario
□ Confirmed no existing test covers this
□ Checked if parameterization is possible
□ Result: No reusable existing test found

Tier 2: CONSOLIDATION
□ Identified related tests (same feature/component)
□ Evaluated if steps are logically connected
□ Confirmed consolidation improves coverage
□ Result: Cannot meaningfully consolidate

Tier 3: CREATE NEW
□ Document why reusability didn't apply
□ Document why consolidation wasn't possible
□ Add reference to similar existing tests
□ Add unique aspects of new test

APPROVAL: ✓ OK to create new test
```

---

## 🚫 Anti-Patterns (NEVER DO)

### Anti-Pattern 1: Duplicate Tests

```javascript
// ❌ BAD - Two identical tests
@test async testLoginValid1() {
  await loginPage.login('admin', 'password123');
  expect(page.url()).toContain('/dashboard');
}

@test async testLoginValid2() {
  await loginPage.login('admin', 'password123');
  expect(page.url()).toContain('/dashboard');
}

// ✅ GOOD - Parameterized
@test.each([
  { user: 'admin' },
  { user: 'superadmin' }
])
async testLoginValid(user) {
  await loginPage.login(user, 'password123');
  expect(page.url()).toContain('/dashboard');
}
```

### Anti-Pattern 2: Slight Variations as Separate Tests

```javascript
// ❌ BAD - Similar tests with minor variations
@test async testSearchByName() { /* ... */ }
@test async testSearchByEmail() { /* ... */ }
@test async testSearchByPhone() { /* ... */ }

// ✅ GOOD - Parameterized
@test.each([
  { searchBy: 'name', value: 'John' },
  { searchBy: 'email', value: 'john@example.com' },
  { searchBy: 'phone', value: '+1234567890' }
])
async testSearch(searchBy, value) { /* ... */ }
```

### Anti-Pattern 3: Unnecessary New Test Class

```javascript
// ❌ BAD - Similar tests in different classes
class LoginTest { 
  @test async testAdminLogin() { /* ... */ }
}

class AdminTest { 
  @test async testAdminAuthentication() { /* ... */ }
}

// ✅ GOOD - One cohesive test class
class AdminTest { 
  @test async testAdminLogin() { /* ... */ }
  @test async testAdminLogout() { /* ... */ }
  @test async testAdminSessionTimeout() { /* ... */ }
}
```

### Anti-Pattern 4: Creating Test When Extension Possible

```javascript
// ❌ BAD - New test instead of extending
// Existing test
@test async testPositiveScenario() { /* ... */ }

// New request: "Add test for negative scenario"
// Wrong: Create new test called testNegativeScenario
@test async testNegativeScenario() { /* ... */ }

// ✅ GOOD - Extend existing to cover both
@test async testPositiveScenario() { /* ... */ }
@test async testNegativeScenario() { /* ... */ }

// OR BETTER - Parameterize
@test.each([
  { scenario: 'positive', expected: 'success' },
  { scenario: 'negative', expected: 'error' }
])
async testScenario(scenario, expected) { /* ... */ }
```

---

## 📝 Consolidation Patterns

### Pattern 1: Related Workflow Steps

```javascript
// BEFORE: Separate tests
@test async testCreateUser() { /* ... */ }
@test async testAssignRole() { /* ... */ }
@test async testGrantPermissions() { /* ... */ }

// AFTER: Single workflow test
@test async testCompleteUserSetup() {
  // Step 1: Create user
  await createUser('john@example.com');
  
  // Step 2: Assign role
  await assignRole('User', 'Admin');
  
  // Step 3: Grant permissions
  await grantPermissions('read', 'write', 'delete');
  
  // Verify full setup
  expect(userExists('john@example.com')).toBe(true);
}
```

### Pattern 2: Same Feature, Different Data

```javascript
// BEFORE: Separate tests for each data set
@test async testLoginWithCorrectPassword() { }
@test async testLoginWithAlmostCorrectPassword() { }
@test async testLoginWithCaseInsensitivePassword() { }

// AFTER: Parameterized test
@test.each([
  { password: 'Password123', shouldPass: true, reason: 'Correct' },
  { password: 'Password12', shouldPass: false, reason: 'Wrong' },
  { password: 'password123', shouldPass: false, reason: 'Case sensitive' }
])
async testPasswordValidation(password, shouldPass, reason) {
  const result = await login('admin', password);
  expect(result).toBe(shouldPass);
}
```

### Pattern 3: Feature Variants

```javascript
// BEFORE: Different tests for login variants
@test async testUsernameLogin() { }
@test async testEmailLogin() { }
@test async testSocialLogin() { }

// AFTER: Consolidated with variants
@test.each([
  { method: 'username', credential: 'admin' },
  { method: 'email', credential: 'admin@example.com' },
  { method: 'social', credential: 'google', provider: 'Google' }
])
async testLoginMethods(method, credential, provider) {
  await login(method, credential, provider);
  expect(page.url()).toContain('/dashboard');
}
```

---

## 🔎 How to Discover Reusability Opportunities

### Finding Similar Tests

```bash
# Search for similar test names in codebase
grep -r "testLogin\|testAuth\|testUser" tests/

# Output might show:
  testLoginValid
  testLoginInvalid
  testLoginTimeout
  testAuthenticationFail
  testUserAuthentication

# Consolidation Opportunity Found!
```

### Using Test Metadata

```javascript
// Tag tests to find consolidation opportunities
@test @login @authentication
async testLoginValid() { /* ... */ }

@test @authentication @security
async testSessionTimeout() { /* ... */ }

// Search by tag: @authentication → Group related tests
```

---

## 🛑 Halt Conditions (CONSOLIDATION CRITICAL)

If ANY of these are violated, HALT immediately:

1. ❌ Creating new test without checking existing tests
2. ❌ Creating more than 2 tests with identical structure
3. ❌ Creating new test steps that duplicate existing steps
4. ❌ Not parameterizing when multiple similar tests exist
5. ❌ Creating separate test classes for related features
6. ❌ Not consolidating related workflow steps

**On Halt**: Display consolidation analysis and request approval.

---

## 📊 Consolidation Metrics

Track consolidation effectiveness:

```
CONSOLIDATION SCORECARD
═════════════════════════════════════

Parameterized Tests: 15 (reuse 1 test for 3 scenarios)
Consolidated Workflows: 8 (merge related tests)
Duplicate Tests Prevented: 23
Test Cases Reduced: 30%

Before Consolidation: 100 tests
After Consolidation: 70 tests
Improvement: 30% reduction with better coverage

Reusability Improvement:
  Week 1: 60% consolidated
  Week 2: 75% consolidated  ↑ +15%
  Week 3: 85% consolidated  ↑ +10%
```

---

## 📋 Documentation Template

Every new test must include consolidation analysis:

```javascript
/**
 * Test: UserLoginTest
 * 
 * CONSOLIDATION ANALYSIS:
 * 
 * Tier 1 - REUSABILITY CHECK:
 * [] Searched existing tests: ✓ Found AuthenticationTest
 * [] Similar scenario exists: ✓ testSystemLogin()
 * [] Parameterization possible: ✗ Different context (user vs system)
 * Decision: Cannot fully reuse, proceed to Tier 2
 * 
 * Tier 2 - CONSOLIDATION ANALYSIS:
 * [] Related tests in same class: ✓ testAdminLogin(), testUserLogout()
 * [] Logical workflow connection: ✗ Login and logout are separate
 * Decision: Tests are independent, proceed to Tier 3
 * 
 * Tier 3 - NEW TEST CREATION:
 * [] Justification: User-specific context differs from admin login
 * [] Reference to similar: See AuthenticationTest::testSystemLogin()
 * [] Unique aspects: Role-based access control validation
 * Decision: ✓ OK to create new test
 */
```

---

## ✅ Success Criteria

Consolidation is successful when:

✅ All existing tests checked before creating new ones  
✅ Parameterization used for similar scenarios  
✅ Related workflows consolidated into cohesive tests  
✅ No duplicate test logic exists  
✅ Reusability score > 80%  
✅ Consolidation documented for each test  
✅ Test count minimized while coverage maximized  
✅ Any test duplication immediately flagged and resolved  

