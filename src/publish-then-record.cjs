"use strict";

const { safeErrorLine } = require("./diagnostics.cjs");

// Provider calls cost money whether or not the review reaches GitHub, so the usage record runs
// after a publishing error too. The publishing error wins over a ledger error.
async function publishThenRecord(publish, record, warn = console.warn) {
  let publishError = null;
  try {
    await publish();
  } catch (error) {
    publishError = error;
  }
  try {
    record();
  } catch (error) {
    if (!publishError) {
      throw error;
    }
    warn(`usage ledger write failed after a publishing error: ${safeErrorLine(error)}`);
  }
  if (publishError) {
    throw publishError;
  }
}

module.exports = { publishThenRecord };
