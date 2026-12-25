import "../styles/Input.css";

function Input({ item, value, onChange, error }) {
  return (
    <div className="input-group">
      <input
        type={item.type}
        name={item.name}
        placeholder={item.placeholder}
        value={value}
        onChange={onChange}
        className={error ? "input error" : "input"}
      />

      {error && <p className="error-text">{error}</p>}
    </div>
  );
}

export default Input;