const validateAuthForm = (values, formType) => {
  const errors = {};
  const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const password_pattern =
    /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  if (formType === "signup" && !values.name) {
    errors.name = "Name is required";
  }

  if (!values.email) {
    errors.email = "Email is required";
  } else if (!email_pattern.test(values.email)) {
    errors.email = "Invalid email format";
  }

  if (!values.password) {
    errors.password = "Password is required";
  } else if (!password_pattern.test(values.password)) {
    errors.password =
      "Password must be at least 8 characters and contain letters and numbers";
  }

  return errors;
};

export default validateAuthForm;
