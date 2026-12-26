/**
 * Copy-email button: writes the owner-supplied address to the clipboard and
 * announces the result through the polite live status.
 */
export function initContact(): void {
  const copyButton =
    document.querySelector<HTMLButtonElement>("[data-copy-email]");
  const copyStatus = document.querySelector<HTMLElement>("[data-copy-status]");
  const copyLabel =
    copyButton?.querySelector<HTMLElement>("[data-copy-label]") ?? null;

  if (!copyButton) return;

  const copyText = async (text: string): Promise<boolean> => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fall back to a temporary textarea below.
      }
    }

    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();

    let copied = false;
    try {
      const legacyDocument = document as unknown as {
        execCommand?: (commandId: string) => boolean;
      };
      copied = legacyDocument.execCommand?.("copy") ?? false;
    } catch {
      copied = false;
    }
    field.remove();
    return copied;
  };

  const email = copyButton.dataset.copyEmail ?? "";
  let resetTimer: ReturnType<typeof setTimeout> | undefined;
  const setLabel = (text: string): void => {
    if (copyLabel) copyLabel.textContent = text;
    else copyButton.textContent = text;
  };

  copyButton.addEventListener("click", async () => {
    const copied = await copyText(email);
    setLabel(copied ? "Copied" : "Copy failed");
    if (copyStatus) {
      copyStatus.textContent = copied
        ? `Copied ${email} to the clipboard.`
        : `Could not copy ${email}.`;
    }

    if (resetTimer !== undefined) {
      clearTimeout(resetTimer);
    }
    resetTimer = setTimeout(() => {
      setLabel("Copy to clipboard");
      if (copyStatus) {
        copyStatus.textContent = "";
      }
    }, 2000);
  });
}
