LIVING ARCHIVE — PROJECT SUBFOLDER STRUCTURE

Open index.html in a browser to preview the website.

FOLDER STRUCTURE
index.html
assets/
  css/styles.css
  js/script.js
  images/
projects/
  256-project/
    index.html
    about.html
    process.html
    result.html
  (future projects go in their own folders)

All CSS and JavaScript are shared from the assets folder. The 256 Project's four HTML pages live inside projects/256-project/.

ADDING A PROJECT
1. Create a folder under projects/, for example projects/city-in-neon/.
2. Put that project's index.html, about.html, process.html, and result.html inside it.
3. Link the homepage tile to projects/city-in-neon/index.html.
4. Link shared CSS from that project's pages with href="../../assets/css/styles.css".
5. Link back to the homepage with href="../../index.html".
6. Put image assets in assets/images/ or in a project-specific images/ folder.

The current project copy and red artwork are starter placeholders and can be replaced with final text and actual images.
