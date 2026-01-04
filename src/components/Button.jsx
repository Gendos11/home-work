function Button({ text, type = 'button', onClick }) {
  return (
    <button type={type} onClick={onClick} className="action-button">
      {text}
    </button>
  )
}

export default Button
