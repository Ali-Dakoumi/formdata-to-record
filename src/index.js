export function formDataToRecord(formData) {
  if (!formData || typeof formData.entries !== "function") {
    throw new TypeError("Expected a FormData-like object with entries()")
  }

  const values = new Map()

  for (const [key, value] of formData.entries()) {
    if (!values.has(key)) {
      values.set(key, value)
      continue
    }

    const current = values.get(key)
    if (Array.isArray(current)) current.push(value)
    else values.set(key, [current, value])
  }

  return Object.fromEntries(values)
}
