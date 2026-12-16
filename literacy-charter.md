# Literacy Charter — cook and rider apps

Date: 2026-12-16 · Binding on DES-002, DES-003, APP-009..APP-020 · See D-25

These rules are **binding, not aspirational**. A cook or rider screen that
breaks one of them is not finished. They hold whatever language ships, which
is why design can start before the language question is answered.

The target is not "readable by someone with low literacy". It is **usable by
someone who does not read the screen at all**, with text present as support
for those who do.

---

## The ten rules

### 1. Numerals, never words, for every quantity

`28` not `twenty-eight`. Numerals are recognised far more widely than words,
across far more languages, by far more people. Every count, time, price and
distance is a numeral.

### 2. No element is text-only

Every actionable thing carries **icon + colour + text**, in that order of
importance. Text is the third channel. Remove the text in a mock-up: if the
screen becomes unusable, the screen is not finished.

### 3. Photographs instead of descriptions

- A cook identifies a dish by **its photo**, not its name.
- A rider identifies a drop by **a photo of the door or gate**, not an address
  string.

Addresses are the single worst offender in this domain: they are long, they
are inconsistently written, and they are useless to someone who cannot read
them quickly in traffic.

### 4. One action per screen on the critical path

"Mark ready" is a full-width button on its own screen. It is not an item in a
list, behind a menu, or one of four equal-weight options. The critical path
for each app is:

- **Cook:** see today's count → see the orders → mark ready
- **Rider:** see the route → collect → deliver → confirm

Everything else is secondary and may be denser.

### 5. State is colour and position, never a word

Not-started, in-progress and done are distinguishable **with the labels
covered**. Colour alone is insufficient — pair it with position, shape or a
fill state, so it survives colour blindness and direct sunlight.

### 6. Voice for anything that must be composed

A cook reporting "my gas cylinder is finished" must not type it. Offer a voice
note, with a structured list of common reasons as the primary path and voice
as the escape hatch.

### 7. No free text is ever required

Every task completes through choices. Free text may exist; it is never the
only way to finish something. A required text field is a wall.

### 8. Money is `₹` and numerals, always

Never spelled, never abbreviated into words, never without the symbol. Cooks
check earnings more carefully than anything else in the app and must never be
unsure what a number means.

### 9. Time is a clock numeral plus a visual countdown

`11:30` beside a bar showing how much of the window is left. A cook should be
able to tell they are behind without reading the word "late".

### 10. Every screen is tested with real cooks before it is built

Not after. QA-009 exists for this. Three cooks and three riders, watched, not
surveyed. A screen that tests badly is redesigned before a line of it is
written.

---

## What this forbids on the server

The rules above are undone by one server habit: **sending prose.**

If the API returns `"Your lunch is running 20 minutes late"`, then no icon can
replace it, no translation can reach it, and no voice feature can read it in a
language the server did not anticipate.

**The server sends a code and its data. The client renders it.**

```
BOX_LATE  { minutesLate: 20 }        not  "Your lunch is 20 minutes late"
COOK_CHANGED { reason: COOK_UNAVAILABLE }  not  "Sunita is unwell today"
```

This is enforced in CI by the prose guard in `tools/check-boundaries.mjs`.
See `dabba/packages/contracts/src/messages.ts` for the catalogue.

---

## Accessibility, which is the same work

Everything above also serves a sighted user in bright sunlight, a user with a
cracked screen, a user wearing gloves, and a screen-reader user. The minimums:

| | |
|---|---|
| Tap target | 48 × 48 dp |
| Text contrast | 4.5:1, and 3:1 for icons |
| Base text size | 16 sp, honouring the system scale |
| Colour | Never the sole carrier of meaning |

---

## Open, and what it does not block

Still unknown: which languages the cooks read, whether they all have Android
phones, and the launch city. **None of these block this charter or the screens
drawn against it.** They block filling in a string file, which is a content
task, and choosing a device target.
