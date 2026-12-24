// Combines progress from this browser and from the cloud without losing either.
// Dictionary words are merged one by one: the newer edit (or delete) wins.
function mergeWords(a = {}, b = {}) {
  const merged = { ...a };
  Object.entries(b).forEach(([id, entry]) => {
    if (!merged[id] || entry.updated > merged[id].updated) merged[id] = entry;
  });
  return merged;
}

function mergeProgress(local, remote) {
  if (!remote) return local;
  const custom = mergeWords(local.custom, remote.custom);
  const localReset = local.resetAt || 0;
  const remoteReset = remote.resetAt || 0;
  // A newer "Reset progress" wins outright, otherwise old data would come back.
  if (localReset !== remoteReset) return { ...(localReset > remoteReset ? local : remote), custom };

  const answered = p => Object.values(p.days || {}).reduce((sum, d) => sum + d.answered, 0);
  const [main, other] = answered(remote) > answered(local) ? [remote, local] : [local, remote];
  const days = { ...other.days };
  Object.entries(main.days || {}).forEach(([date, day]) => {
    days[date] = !days[date] || day.answered >= days[date].answered ? day : days[date];
  });
  return {
    ...main,
    signs: { ...other.signs, ...main.signs },
    runs: { ...other.runs, ...main.runs },
    words: { ...other.words, ...main.words },
    seen: [...new Set([...(other.seen || []), ...(main.seen || [])])].slice(-500),
    days,
    custom,
  };
}
