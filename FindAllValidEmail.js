function getValidEmails(emailList) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  return emailList.filter(email => emailRegex.test(email));
}

// Example usage:
const emails = [
  "a@g.in",
  "john.doe@example.com",
  "invalid-email",
  "jane@doe",
  "hello@world.net",
  "noatsymbol.com",
  "user@domain.co.in"
];

const validEmails = getValidEmails(emails);
console.log("Valid Emails:", validEmails);


/*
^: Start of the string.

[^\s@]+: One or more characters that are not a space (\s) or an @ symbol. This is the username part before the @.

@: The literal @ symbol separating the username and domain.

[^\s@]+: Again, one or more characters that are not a space or @. This is the domain name (like gmail, yahoo, etc.).

\.: A literal dot (.), escaped because dot has special meaning in regex.

[^\s@]+: One or more characters that are not a space or @. This is the domain extension (like com, org, net, etc.).

$: End of the string.
*/
