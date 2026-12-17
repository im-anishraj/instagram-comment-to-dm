// BullMQ reserves colons in job IDs. Encode each identifier separately so
// webhook redeliveries deduplicate without colliding with delayed retries.
export function commentJobId(accountId: string, commentId: string, retry = 0) {
  const account = encodeURIComponent(accountId);
  const comment = encodeURIComponent(commentId);
  return `comment|${account}|${comment}|${retry}`;
}
