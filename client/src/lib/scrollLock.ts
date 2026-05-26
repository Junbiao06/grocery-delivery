let lockCount = 0;
let scrollY = 0;
let originalBodyOverflow = "";
let originalBodyPaddingRight = "";
let originalBodyOverscrollBehavior = "";
let originalHtmlOverflow = "";
let originalHtmlOverscrollBehavior = "";

export const scrollLock = () => {
  lockCount += 1;

  if (lockCount > 1) {
    return () => {
      lockCount = Math.max(0, lockCount - 1);
    };
  }

  scrollY = window.scrollY;
  originalBodyOverflow = document.body.style.overflow;
  originalBodyPaddingRight = document.body.style.paddingRight;
  originalBodyOverscrollBehavior = document.body.style.overscrollBehavior;
  originalHtmlOverflow = document.documentElement.style.overflow;
  originalHtmlOverscrollBehavior =
    document.documentElement.style.overscrollBehavior;

  const scrollbarWidth =
    window.innerWidth - document.documentElement.clientWidth;

  document.body.style.overflow = "hidden";
  document.body.style.overscrollBehavior = "none";
  document.documentElement.style.overflow = "hidden";
  document.documentElement.style.overscrollBehavior = "none";

  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }

  return () => {
    lockCount = Math.max(0, lockCount - 1);

    if (lockCount > 0) return;

    document.body.style.overflow = originalBodyOverflow;
    document.body.style.paddingRight = originalBodyPaddingRight;
    document.body.style.overscrollBehavior = originalBodyOverscrollBehavior;
    document.documentElement.style.overflow = originalHtmlOverflow;
    document.documentElement.style.overscrollBehavior =
      originalHtmlOverscrollBehavior;

    window.scrollTo(0, scrollY);
  };
};
