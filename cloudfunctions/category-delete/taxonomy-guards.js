function assertOwnedRecord(record, openId, message) {
  if (!record || record.ownerOpenId !== openId) {
    throw new Error(message);
  }
}

module.exports = {
  assertOwnedRecord,
};

