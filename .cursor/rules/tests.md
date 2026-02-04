# Tests

## Framework

Use Jest for unit and integration tests.

**Example:**
```typescript
import { describe, it, expect } from '@jest/globals';

describe('UserService', () => {
  it('should create a new user', () => {
    const user = createUser({ name: 'John', email: 'john@example.com' });
    expect(user.name).toBe('John');
  });
});
```

## Run

Run tests with:
```bash
npm test
```

## Independence

Tests should be independent and runnable in isolation.

**Example:**
```typescript
// ❌ Avoid
let sharedUser: User;

it('should create user', () => {
  sharedUser = createUser({ name: 'John' });
});

it('should update user', () => {
  // depends on previous test
  updateUser(sharedUser.id, { name: 'Jane' });
});

// ✅ Prefer
it('should create user', () => {
  const user = createUser({ name: 'John' });
  expect(user.name).toBe('John');
});

it('should update user', () => {
  const user = createUser({ name: 'John' });
  const updated = updateUser(user.id, { name: 'Jane' });
  expect(updated.name).toBe('Jane');
});
```

## AAA / GWT

Follow Arrange, Act, Assert (or Given, When, Then) structure.

**Example:**
```typescript
it('should calculate total price with discount', () => {
  // Arrange (Given)
  const items = [
    { price: 100, quantity: 2 },
    { price: 50, quantity: 1 }
  ];
  const discountPercentage = 10;
  
  // Act (When)
  const total = calculateTotal(items, discountPercentage);
  
  // Assert (Then)
  expect(total).toBe(225); // (200 + 50) * 0.9
});
```

## Mocks and Time

Mock Date when necessary to make tests deterministic.

**Example:**
```typescript
import { jest } from '@jest/globals';

it('should set created date correctly', () => {
  // Arrange
  const mockDate = new Date('2024-01-01T12:00:00Z');
  jest.spyOn(global, 'Date').mockImplementation(() => mockDate);
  
  // Act
  const user = createUser({ name: 'John' });
  
  // Assert
  expect(user.createdAt).toEqual(mockDate);
  
  // Cleanup
  jest.restoreAllMocks();
});
```

## Focus and Clarity

Test one behavior per test. Avoid very large tests.

**Example:**
```typescript
// ❌ Avoid
it('should handle user operations', () => {
  const user = createUser({ name: 'John' });
  expect(user.name).toBe('John');
  
  const updated = updateUser(user.id, { email: 'john@example.com' });
  expect(updated.email).toBe('john@example.com');
  
  deleteUser(user.id);
  const deleted = getUser(user.id);
  expect(deleted).toBeNull();
});

// ✅ Prefer
describe('UserService', () => {
  it('should create a new user', () => {
    const user = createUser({ name: 'John' });
    expect(user.name).toBe('John');
  });
  
  it('should update user email', () => {
    const user = createUser({ name: 'John' });
    const updated = updateUser(user.id, { email: 'john@example.com' });
    expect(updated.email).toBe('john@example.com');
  });
  
  it('should delete user', () => {
    const user = createUser({ name: 'John' });
    deleteUser(user.id);
    const deleted = getUser(user.id);
    expect(deleted).toBeNull();
  });
});
```

## Coverage

Aim for meaningful coverage; use `--coverage` to review results.

**Example:**
```bash
npm test -- --coverage

# Configure coverage thresholds in package.json jest config
{
  "jest": {
    "coverageThreshold": {
      "global": {
        "branches": 80,
        "functions": 80,
        "lines": 80,
        "statements": 80
      }
    }
  }
}
```

## Clear Expectations

Assert all important fields in your tests.

**Example:**
```typescript
// ❌ Avoid
it('should create user with full details', () => {
  const user = createUser({ 
    name: 'John',
    email: 'john@example.com',
    age: 30 
  });
  expect(user.name).toBe('John');
  // missing assertions for email and age
});

// ✅ Prefer
it('should create user with full details', () => {
  const user = createUser({ 
    name: 'John',
    email: 'john@example.com',
    age: 30 
  });
  expect(user.name).toBe('John');
  expect(user.email).toBe('john@example.com');
  expect(user.age).toBe(30);
  expect(user.id).toBeDefined();
  expect(user.createdAt).toBeInstanceOf(Date);
});
```

## Test Naming

Use descriptive test names that explain expected behavior.

**Example:**
```typescript
// ❌ Avoid
it('test user', () => {});
it('works', () => {});

// ✅ Prefer
it('should create user with valid email', () => {});
it('should throw error when email is invalid', () => {});
it('should return null when user not found', () => {});
```
