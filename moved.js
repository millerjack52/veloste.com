// Keep existing bookmarks to the quote form, work, and brief builder.
const target = document.querySelector('link[rel="canonical"]');
if (target) location.replace(new URL(target.href).pathname + location.hash);
