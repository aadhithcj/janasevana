/** An email address that, when it must wrap, breaks before the "@" rather than mid-word. */
export function EmailText({ email }: { email: string }) {
  const [local, domain] = email.toLowerCase().split('@');
  return (
    <>
      {local}
      <wbr />@{domain}
    </>
  );
}
