# Playwright + POM: Key Notes

## 1. POM structure
| Layer | Contains | Doesn't contain |
|---|---|---|
| Page Object (`POM/`) | Locators, actions, getters | Test data, assertions |
| Test data (`test-data/*.data.ts`) | Valid/invalid/edge-case inputs + expected results | UI logic |
| Test (`tests/*.spec.ts`) | Scenario steps + assertions | Raw selectors |
| `.env` | Real credentials (never commit) | — |

- Data-driven tests: loop over a data array → one `test()` per case.
- Locators say **where** the element is; assertions check **what** it contains. Don't put expected text in the locator.

## 2. Constructor / getter / setter
| | Constructor | `get` | `set` |
|---|---|---|---|
| Purpose | Initialize the object | Read a value | Write a value |
| Params | Any | None | Exactly 1 |
| Can be `async` | No | No | No |

- In POM: use a **constructor** (`constructor(page: Page)`). TS getters/setters rarely fit because browser work is async.
- "Setter" in POM = an action method (`fillUsername`, `login`).

## 3. Shared instance vs per-test instance
- `export default new LoginPage` → one object per worker, reused across tests. OK only if **stateless**.
- `new LoginPage(page)` per test → matches Playwright's fresh `page` per test, can store locators safely. **Scales better.**
- Best for large suites: constructor + **fixtures** (`test.extend`).

## 4. XPath tips
- `@class="x"` = **exact full-string** match. Fails when the element has several classes.
- Use `contains(@class, "x")` for one class among many.
- Quote values: `@name="username"`, not `@name=username`.
- Axes: `/..` = parent (up), `following-sibling::` / `preceding-sibling::` = same level, `/x` `//x` = down.
- Debug: run each step in DevTools (Ctrl+F) and check where it lands.
- Make locators unique (anchor on an input, e.g. `//input[@name="username"]/../following-sibling::span`).

## 5. Promise, async, await
- **Promise** = a value that arrives later. Built into JavaScript (ES2015); TS adds the `<T>` type.
- `Promise<string | null>` = generic `Promise` + **union type** `string | null`.
- `await` → gets the value out of a Promise.
- An `async` function **always** returns a Promise.
- `locator.textContent()`:
  - element found → text (or `""` if empty)
  - element not found → waits, then **throws a timeout error** (does not return `null`)
  - multiple matches → strict mode error

## 6. Locators are lazy
- `page.locator(...)` does **not** contact the browser; it only describes how to find the element.
- The browser is contacted on use: actions (`click`, `fill`), reads (`textContent`), or `expect(...)`.

## 7. Assertions
- `toHaveText`, `toHaveCount`, `toBeVisible` → need a **Locator**. They **auto-retry** (default 5s).
- `toBe`, `toEqual` → plain values. **No retry.**
- Error *"Property 'toHaveText' does not exist on type ... Promise"* → you passed a Promise, not a Locator.
- Prefer `await expect(locator).toHaveText(...)` over `expect(await locator.textContent()).toBe(...)` (less flaky).

## 8. When to use async/await in page-object methods
| Method does | async? | Example |
|---|---|---|
| Returns a Locator (for assertions) | **No** | `getErrorMessage(page) { return page.locator(...) }` |
| Action (click, fill, goto) | **Yes** | `login()` |
| Reads a value to **use** in code | **Yes** | `getUserName()` → `textContent()` + parse |
| Pure logic | **No** | build a URL |

**Rule:** calls a Playwright method that returns a Promise → `async` + `await`. Otherwise → no `async`.

## Summary
Returns a Locator → no async. The await happens later, in await expect(...) or await locator.click().
Calls the browser inside (action or reading a value) → async + await.
Assertions in the test → always await expect(...).