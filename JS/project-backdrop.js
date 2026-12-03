for (const image of document.querySelectorAll(".title > .title-image")) {
  const title = image.parentElement;
  const backgroundSrc = title.dataset.backgroundSrc;
  let background = image;
  if (backgroundSrc && new URL(backgroundSrc, document.baseURI).href !== image.src) {
    background = new Image();
    background.src = backgroundSrc;
  }
  const backdrop = document.createElement("canvas");
  const context = backdrop.getContext("2d");
  if (!context) continue;

  backdrop.className = "title-backdrop";
  backdrop.setAttribute("aria-hidden", "true");
  title.prepend(backdrop);

  const drawBackdrop = () => {
    const source = background.naturalWidth ? background : image;
    const { naturalWidth, naturalHeight } = source;
    if (!naturalWidth || !naturalHeight) return;

    const area = backdrop.getBoundingClientRect();
    const picture = image.getBoundingClientRect();
    if (!picture.width || !picture.height) return;
    const scale = Math.min(picture.width / naturalWidth, picture.height / naturalHeight);
    const width = naturalWidth * scale;
    const height = naturalHeight * scale;
    const left = picture.left - area.left + (picture.width - width) / 2;
    const top = picture.top - area.top + (picture.height - height) / 2;
    const right = left + width;
    const bottom = top + height;
    backdrop.width = Math.ceil(area.width);
    backdrop.height = Math.ceil(area.height);

    // Extend only the outermost row or column into each gap.
    const columns = [
      [0, 1, 0, left],
      [0, naturalWidth, left, width],
      [naturalWidth - 1, 1, right, backdrop.width - right],
    ];
    const rows = [
      [0, 1, 0, top],
      [0, naturalHeight, top, height],
      [naturalHeight - 1, 1, bottom, backdrop.height - bottom],
    ];

    for (const [sx, sw, dx, dw] of columns) {
      for (const [sy, sh, dy, dh] of rows) {
        context.drawImage(source, sx, sy, sw, sh, dx, dy, dw, dh);
      }
    }

  };

  image.addEventListener("load", drawBackdrop);
  if (background !== image) background.addEventListener("load", drawBackdrop);
  new ResizeObserver(drawBackdrop).observe(title);
}
