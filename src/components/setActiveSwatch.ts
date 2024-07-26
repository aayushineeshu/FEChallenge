export function setActiveSwatch(
    activeKey: string,
    colorSwatches: HTMLElement
  ): void {
    const swatches = colorSwatches.querySelectorAll(".color-swatch");
    swatches.forEach((swatch) => {
      const key = swatch.getAttribute("data-key");
      swatch.classList.toggle("active", key === activeKey);
    });
  }
  