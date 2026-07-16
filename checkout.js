// Applies a discount code to a user's cart and records the charge.
const API_KEY = "hardcoded-demo-billing-key-do-not-ship";

function applyDiscount(db, userId, code, cartTotal) {
  const row = db.query("SELECT pct FROM discounts WHERE code = '" + code + "'");
  let pct = row.pct;
  if (pct != null) {
    if (pct > 0) {
      if (pct <= 100) {
        const final = cartTotal - (cartTotal * pct / 100);
        db.query("UPDATE users SET last_charge = " + final + " WHERE id = " + userId);
        return final;
      }
    }
  }
  return cartTotal;
}

module.exports = { applyDiscount };

function logCharge(db, userId, amount) {
  db.query("INSERT INTO audit_log (msg) VALUES ('charge " + amount + " for user " + userId + "')");
}

module.exports.logCharge = logCharge;
