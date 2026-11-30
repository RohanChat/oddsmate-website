import assert from "node:assert/strict"
import test from "node:test"
import {
  X_COMPLETE_REGISTRATION_EVENT_ID,
  isSuccessfulParticipation,
  reduceConversion,
} from "./waitlist-conversion.ts"

const idle = { pending: false, fired: false }

test("page load participation does not fire", () => {
  const next = reduceConversion(idle, {
    type: "participation",
    detail: { errors: {}, isNew: true },
  })
  assert.equal(next.shouldFire, false)
  assert.equal(next.fired, false)
})

test("a failed submit does not fire and clears the attempt", () => {
  const pending = reduceConversion(idle, { type: "attempt" })
  const next = reduceConversion(pending, {
    type: "participation",
    detail: { errors: { email: "Participation failed because your data is invalid" } },
  })
  assert.equal(next.shouldFire, false)
  assert.equal(next.pending, false)
})

test("expired and trial-limit responses do not fire", () => {
  const pending = reduceConversion(idle, { type: "attempt" })
  assert.equal(
    reduceConversion(pending, {
      type: "participation",
      detail: { errors: {}, expired: true },
    }).shouldFire,
    false
  )
  assert.equal(
    reduceConversion(pending, {
      type: "participation",
      detail: { errors: {}, trialLimitReached: true },
    }).shouldFire,
    false
  )
})

test("a successful submit fires once", () => {
  const pending = reduceConversion(idle, { type: "attempt" })
  const success = reduceConversion(pending, {
    type: "participation",
    detail: { errors: {}, isNew: true, referralCode: "abc" },
  })
  assert.equal(success.shouldFire, true)
  assert.equal(success.fired, true)

  const duplicate = reduceConversion(success, {
    type: "participation",
    detail: { user: { email: "a@example.com" } },
  })
  assert.equal(duplicate.shouldFire, false)
})

test("an identified user payload counts as success only after an attempt", () => {
  assert.equal(isSuccessfulParticipation({ user: { email: "a@example.com" } }), true)
  assert.equal(isSuccessfulParticipation({}), false)
  assert.equal(isSuccessfulParticipation(null), false)
  const next = reduceConversion(reduceConversion(idle, { type: "attempt" }), {
    type: "participation",
    detail: { user: { email: "a@example.com" } },
  })
  assert.equal(next.shouldFire, true)
})

test("event id is the Complete Registration id", () => {
  assert.equal(X_COMPLETE_REGISTRATION_EVENT_ID, "tw-rc5et-13bu2y")
})
