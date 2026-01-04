export default function Input({
  placeholder = '',
  type = 'text',
  value,
  onChange,
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="text-input"
    />
  )
}
