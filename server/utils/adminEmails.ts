export const parseAdminEmails = (adminEmails?: string): string[] => {
  if (!adminEmails) return [];

  return adminEmails
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
};

export const isAdminEmail = (email: string | null | undefined): boolean => {
  if (!email) return false;

  return parseAdminEmails(process.env.ADMIN_EMAILS).includes(
    email.trim().toLowerCase()
  );
};
