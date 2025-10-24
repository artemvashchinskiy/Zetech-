const components = [
  'navbar',
  'hero',
  'features',
  'products',
  'why',
  'delivery',
  'features',
  'contact',
  'footer'
];

components.forEach(name => {
  fetch(`components/${name}.html`)
    .then(res => res.text())
    .then(html => {
      document.getElementById(name).innerHTML = html;
    })
    .catch(err => console.error(`Error loading ${name}:`, err));
});
