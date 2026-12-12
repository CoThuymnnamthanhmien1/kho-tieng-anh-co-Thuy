# Upload the 55-image illustration pack here

Place the downloaded file named:

`Team_Co_Thuy_55_Tranh_3D.zip`

in this folder (`assets-upload/`) using GitHub's **Add file → Upload files** page.

After you commit the ZIP to the `main` branch, GitHub Actions automatically:
1. Extracts the ZIP into `public/assets/vocabulary/`.
2. Checks that all 55 WebP illustrations are present.
3. Builds the React app.
4. Publishes the updated site to GitHub Pages.

The ZIP contains 55 individual images in 11 topic folders. Do not rename the ZIP unless you also update the workflow path.

Until the ZIP is uploaded, the app keeps its emoji fallback illustrations.
