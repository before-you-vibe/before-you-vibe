export async function copyMessage(field, status, copied, selected) {
  try {
    await navigator.clipboard.writeText(field.value);
    status.textContent = copied;
  } catch {
    field.focus();
    field.select();
    status.textContent = selected;
  }
}
