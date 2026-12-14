export type FormDataRecordValue = FormDataEntryValue | FormDataEntryValue[]

/** Convert FormData entries into an object. Repeated field names become arrays. */
export declare function formDataToRecord(
  formData: FormData,
): Record<string, FormDataRecordValue>
