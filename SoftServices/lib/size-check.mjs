export const limits = [100, 200, 500, 1000, 2000, 5000, 10000];

export function sizeCheck(bytes, kb) {
  if (!limits.includes(kb)) return '';
  const difference = bytes - kb * 1000;
  const label = bytes.toLocaleString('en-US') + ' bytes';
  if (!difference) return label + ' exactly at the limit. A strict "under" rule needs a smaller file.';
  if (difference < 0) return label + ' - below the limit by ' + (-difference).toLocaleString('en-US') + ' bytes.';
  return label + ' - over the limit by ' + difference.toLocaleString('en-US') + ' bytes.';
}
