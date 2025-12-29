"use client";

type Props = {
  label?: string;
  name: string;
  value: string;
  placeholder?: string;
  type?: string;
  error?: string;
  onChange: (value: string) => void;
  transform?: (v: string) => string;
  maxLength?: number;
  multiline?: boolean;
};

export default function ValidatedInput({
  label,
  name,
  value,
  placeholder,
  type = "text",
  error,
  onChange,
  transform,
  maxLength,
  multiline = false,
}: Props) {
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const val = transform ? transform(e.target.value) : e.target.value;
    onChange(val);
  };

  return (
    <div style={{ marginBottom: 12 }}>
      {label && (
        <label htmlFor={name} style={{ display: "block", marginBottom: 4 }}>
          {label}
        </label>
      )}

      {multiline ? (
        <textarea
          id={name}
          name={name}
          value={value}
          placeholder={placeholder}
          maxLength={maxLength}
          onChange={handleChange}
          rows={3}
          style={{ width: "100%" }}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          placeholder={placeholder}
          maxLength={maxLength}
          onChange={handleChange}
          style={{ width: "100%" }}
        />
      )}

      {error && (
        <div style={{ color: "red", fontSize: 12, marginTop: 4 }}>{error}</div>
      )}
    </div>
  );
}
