export function EmailAddress({ email }: { email: string }) {
  const separator = email.lastIndexOf("@");
  if (separator < 1) return email;
  return <>{email.slice(0, separator)}<wbr />{email.slice(separator)}</>;
}
