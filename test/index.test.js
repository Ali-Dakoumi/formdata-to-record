import test from "node:test"
import assert from "node:assert/strict"
import { formDataToRecord } from "../src/index.js"

test("converts unique text fields into an object", () => {
  const formData = new FormData()
  formData.set("name", "Ada")
  formData.set("subscribe", "yes")

  assert.deepEqual(formDataToRecord(formData), {
    name: "Ada",
    subscribe: "yes",
  })
})

test("preserves repeated fields as ordered arrays", () => {
  const formData = new FormData()
  formData.append("tag", "js")
  formData.append("tag", "frontend")
  formData.append("tag", "oss")

  assert.deepEqual(formDataToRecord(formData), {
    tag: ["js", "frontend", "oss"],
  })
})

test("keeps File values instead of stringifying them", () => {
  const formData = new FormData()
  const file = new File(["hello"], "hello.txt", { type: "text/plain" })
  formData.append("attachment", file)

  const result = formDataToRecord(formData)

  assert.equal(result.attachment.name, "hello.txt")
  assert.equal(result.attachment.type, "text/plain")
})

test("does not treat prototype-related field names as object properties", () => {
  const formData = new FormData()
  formData.set("__proto__", "safe")
  formData.set("constructor", "also safe")

  const result = formDataToRecord(formData)

  assert.equal(Object.getPrototypeOf(result), Object.prototype)
  assert.equal(Object.hasOwn(result, "__proto__"), true)
  assert.equal(result["__proto__"], "safe")
  assert.equal(result.constructor, "also safe")
})

test("rejects values that do not expose FormData entries", () => {
  assert.throws(
    () => formDataToRecord({}),
    { name: "TypeError", message: "Expected a FormData-like object with entries()" },
  )
})
