document.querySelectorAll('#nav, #bn').forEach(menu => {
  // Skip if this menu already has a Map button
  if ([...menu.children].some(b => b.textContent.trim() === 'Map')) return;

  const btn = document.createElement('button');
  btn.innerHTML = `
    <svg viewBox="0 0 24 24"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/></svg>
    <span>Map</span>`;
  btn.onclick = () => (location.href = 'Map.html');

  // Place it right after Home
  menu.insertBefore(btn, menu.children[1] || null);
});