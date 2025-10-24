zetech/
│
├── index.html
├── js/
│   ├── loadComponents.js
│   └── main.js
    |---navbar.js
    |---delivery.js
│
├── components/
│   ├── navbar.html
│   ├── hero.html
    |-----why.html
    |---products.html 
│   ├── delivery.html
    |----features.html
│   ├── contact.html
│   └── footer.html
│
├── css/
│   └── style.css
│
└── assets/
    └── images/...



cd path/to/your/modular-landing
cd .
git status
git init
git add .
git commit -m "Initial commit: modular JS landing"
git remote -v
...................
Show detailed info
git remote show origin
....................
If you want to change the URL
git remote set-url origin https://github.com/YOUR_USERNAME/new-repo.git
....................
git remote add origin https://github.com/YOUR_USERNAME/modular-landing.git
git branch -M main
git push -u origin main

git add .
git commit -m "Update header + hero blocks"
git push