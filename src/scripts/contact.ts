/**
 * Copy-email icon button: writes the owner-supplied address to the clipboard,
 * swaps to a check mark briefly, and announces the result through the polite
 * live status. Falls back to a temporary textarea when Clipboard API is absent.
 */
export function initContact(): void {
  const copyButton =
    document.querySelector<HTMLButtonElement>("[data-copy-email]");
  const copyStatus = document.querySelector<HTMLElement>("[data-copy-status]");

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
  const defaultLabel =
    copyButton.getAttribute("aria-label") ?? `Copy email address ${email}`;
  const defaultTitle = copyButton.getAttribute("title") ?? "Copy email";
  let resetTimer: ReturnType<typeof setTimeout> | undefined;

  copyButton.addEventListener("click", async () => {
    const copied = await copyText(email);

    copyButton.dataset.copied = copied ? "true" : "false";
    copyButton.setAttribute(
      "aria-label",
      copied
        ? `Email address ${email} copied`
        : `Could not copy email address ${email}`,
    );
    copyButton.title = copied ? "Copied" : "Copy failed";

    if (copyStatus) {
      copyStatus.textContent = copied
        ? `Copied ${email} to the clipboard.`
        : `Could not copy ${email}.`;
    }

    if (resetTimer !== undefined) {
      clearTimeout(resetTimer);
    }
    resetTimer = setTimeout(() => {
      delete copyButton.dataset.copied;
      copyButton.setAttribute("aria-label", defaultLabel);
      copyButton.title = defaultTitle;
      if (copyStatus) {
        copyStatus.textContent = "";
      }
    }, 2000);
  });
}
