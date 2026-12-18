type FieldProps = {
  name: string;
  label: string;
  value?: string;
  hint?: string;
  max?: number;
  rows?: number;
  type?: string;
  optional?: boolean;
  readOnly?: boolean;
  pattern?: string;
};
export function Field({
  name,
  label,
  value,
  hint,
  max,
  rows,
  type = "text",
  optional,
  readOnly,
  pattern,
}: FieldProps) {
  const props = {
    name,
    defaultValue: value,
    required: !optional,
    maxLength: max,
    readOnly,
    id: "owner-" + name,
  };
  return (
    <div className="owner-field">
      <label htmlFor={props.id}>{label}</label>
      {hint && <small>{hint}</small>}
      {rows ? (
        <textarea {...props} rows={rows} data-lenis-prevent />
      ) : (
        <input {...props} type={type} pattern={pattern} />
      )}
    </div>
  );
}
