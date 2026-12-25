import { useState } from "react";
import Input from "./Input";
import formData from "../data/formData";
import "../styles/Form.css";

function Form() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setValues({
      ...values,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    formData.forEach((item) => {
      if (!values[item.name].trim()) {
        newErrors[item.name] = item.name === "email"
          ? "Email cannot be empty"
          : `${item.placeholder} cannot be empty`;
      }
    });

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (values.email.trim() && !emailRegex.test(values.email)) {
      newErrors.email = "Looks like this is not an email";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert("Your form has been submitted!");
      setValues({
        firstName: "",
        lastName: "",
        email: "",
        password: ""
      });
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      {formData.map((item) => (
        <Input
          key={item.id}
          item={item}
          value={values[item.name]}
          onChange={handleChange}
          error={errors[item.name]}
        />
      ))}

      <button type="submit" className="submit-btn">
        CLAIM YOUR FREE TRIAL
      </button>

      <p className="terms">
        By clicking the button, you are agreeing to our
        <span> Terms and Services</span>
      </p>
    </form>
  );
}

export default Form;