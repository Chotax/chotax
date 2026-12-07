export function scrollToSection(sectionId, behavior) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  const scrollPadding = Number.parseFloat(
    window.getComputedStyle(document.documentElement).scrollPaddingTop,
  ) || 0;
  const top = section.getBoundingClientRect().top + window.scrollY - scrollPadding;
  window.scrollTo({ top, behavior });
}
