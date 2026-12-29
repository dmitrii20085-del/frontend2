export default function Button({ children, ...props }) {
  return (
    <button type="button" className="primary" {...props}>
      {children}
    </button>
  )
}
