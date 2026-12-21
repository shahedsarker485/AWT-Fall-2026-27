export type FormValues = {
  name: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  slot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
};

export type FormErrors = Record<string, string>;

export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 3 || !/^[A-Za-z ]+$/.test(values.name)) {
    errors.name = "Enter your full name (letters only)";
  }

  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    errors.studentId = "ID must look like 23-51234-1";
  }

  const emailEnd = "@student.aiub.edu";
  if (!values.email.endsWith(emailEnd) || values.email.length <= emailEnd.length) {
    errors.email = "Use your AIUB student email";
  }

  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    errors.mobile = "Enter a valid BD mobile number";
  }

  if (values.route === "") {
    errors.route = "Select a route";
  }

  if (values.slot === "") {
    errors.slot = "Choose a pickup slot";
  }

  const monthsNumber = Number(values.months);
  if (!/^\d+$/.test(values.months) || monthsNumber < 1 || monthsNumber > 6) {
    errors.months = "Months must be 1 to 6";
  }

  if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/[0-9]/.test(values.password)
  ) {
    errors.password = "Weak password";
  }

  if (values.confirmPassword !== values.password) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!values.terms) {
    errors.terms = "You must accept the transport rules";
  }

  return errors;
}

export function getStrength(password: string): number {
  let score = 0;
  if (password.length >= 8) score = score + 1;
  if (/[A-Z]/.test(password)) score = score + 1;
  if (/[0-9]/.test(password)) score = score + 1;
  return score;
}