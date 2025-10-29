function validateAndPreparePaymentData(paymentData) {
  const { master_card, exp_year, exp_month, cvv_code } = paymentData;
  const cardNumber = master_card.toString();
  
  const errors = [];

  // Check numeric card number
  if (!/^\d+$/.test(cardNumber)) {
    errors.push("Card number must be numeric.");
  }

  // Check if card number is exactly 16 digits
  if (cardNumber.length !== 16) {
    errors.push("Card number must be 16 digits long. please try again");
  }

  let cardType = null;
  // Only check for MasterCard pattern if numeric and length are valid
  if (/^\d{16}$/.test(cardNumber)) {
    if (/^5[1-5]/.test(cardNumber)) {
      cardType = "master_card";
    } else {
      errors.push("Only MasterCard numbers starting with 51-55 are accepted. Please try again.");
    }
  }

  // Validate expiry year
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1;

  if (exp_year < currentYear) {
    errors.push("Expiry year cannot be in the past.");
  } else if (exp_year === currentYear && exp_month < currentMonth) {
    errors.push("Expiry month cannot be in the past.");
  }

  // Validate expiry month
  if (exp_month < 1 || exp_month > 12) {
    errors.push("Expiry month must be between 1 and 12.");
  }

  // Validate CVV (MasterCard CVV must be 3 digits)
  if (!/^\d{3}$/.test(cvv_code)) {
    errors.push("CVV must be 3 digits. Please try again.");
  }

  // Return the errors if any
  if (errors.length > 0) {
    return errors;
  }

  // Build final JSON with card type as key
  const result = {
    [cardType]: Number(cardNumber),
    exp_year: exp_year,
    exp_month: exp_month,
    cvv_code: cvv_code
  };

  return result;
}