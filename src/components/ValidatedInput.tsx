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
};

export default function ValidatedInput({
  label,
  value,
  placeholder,
  type = "text",
  error,
  onChange,
  transform,
  maxLength,
}: Props) {
  return (
    <div style={{ marginBottom: 12 }}>
      {label && <div>{label}</div>}

      <input
        type={type}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(e) => {
          const val = transform ? transform(e.target.value) : e.target.value;
          onChange(val);
        }}
      />

      {error && <div style={{ color: "red", fontSize: 12 }}>{error}</div>}
    </div>
  );
}
