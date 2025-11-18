export const formatPhoneNumber = (phone?: string) => {
  if (!phone) return undefined;
  const digits = phone.replace(/\D/g, "");
  return digits.replace(/^(\d{3})(\d{3})(\d+)$/, "($1) $2 $3");
};
