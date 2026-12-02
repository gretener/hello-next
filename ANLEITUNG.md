# ivogretener.ch – how to update the site

## Change text or projects
All words and projects are in **`lib/content.js`**. Open it in a text editor,
change what you need, save.

## Add photos to a project
Phone-size copies (`-1280`) are made automatically when you run `npm run build`,
which also prints each photo's `w` and `h` (pixel size) for `lib/content.js`.
The order and layout of a project's photos is set in `rows` – see the Flawil project.

1. Export JPEGs: 2560 px long side, sRGB, quality ~80, under 1 MB.
2. Put them in `public/fotos/<slug>/` – e.g. `public/fotos/wohnhaus-zuerich/fassade.jpg`.
   (`<slug>` is the project's `slug` in `lib/content.js`.)
3. In `lib/content.js`, write the file name in that photo's `file: ""`,
   e.g. `file: "fassade.jpg"`, and describe the photo in `alt`.
4. The first photo of a project is its cover image.

Portrait for the About page: `public/fotos/portrait/` – then set the file
name in `components/Pages.js` (search for `slug="portrait"`).

## Build and upload
1. Terminal in this folder: `npm install` (only the first time), then `npm run build`.
2. Upload the **contents** of the `out` folder to the main folder on your hosting.
   Include the hidden file `.htaccess` (Mac: press Cmd + Shift + . in Finder to see it).

## Go live on Google
When real photos and texts are in, set `readyForGoogle: true` in
`lib/content.js`, build and upload. Then add the site in Google Search Console
(search.google.com/search-console) and submit `https://ivogretener.ch/sitemap.xml`.

## Automatic publishing (GitHub)
Every change saved to GitHub is built and uploaded to the hosting automatically
(see `.github/workflows/deploy.yml`). Progress: the **Actions** tab on GitHub.
The FTP login lives in GitHub → Settings → Secrets and variables → Actions:
secrets `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`; variable `FTP_DIR`
(the website's main folder on the server, ending in `/`, e.g. `httpdocs/`).
If the upload fails with an encryption (TLS) error, add the variable
`FTP_PROTOCOL` with the value `ftp`.
