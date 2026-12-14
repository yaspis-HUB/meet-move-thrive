# Meet.Move.Thrive website

A responsive beginner-friendly website built with plain HTML, CSS, and JavaScript.

## Open it on Windows

1. Download and unzip `meet-move-thrive.zip`.
2. Open Visual Studio Code.
3. Choose **File → Open Folder** and select the `meet-move-thrive` folder.
4. Open `index.html`.
5. Right-click inside the editor and choose **Open with Live Server** if you have the Live Server extension.
   - If you do not have Live Server, open File Explorer and double-click `index.html`. Chrome will open the website.
6. Edit the files, save with `Ctrl + S`, and refresh Chrome.

## What works now

- Responsive navigation, including mobile menu.
- Activity cards and event category filters.
- Save/unsave interest in sample events using browser local storage.
- Demo membership sign-up saved in the current browser only.
- Contact form validation and email-app preparation after you configure the contact email.
- Current year in the footer.

## Important before publishing

This is a **front-end website**, not yet a production membership platform. Sign-ups and saved events stay in the visitor's browser and are not sent to you. A real public membership system needs a secure backend/database and privacy policy. The contact form uses the visitor's email application (mailto), not a server.

### Set your contact email

Open `script.js` and change:

```js
const CONTACT_EMAIL = "hello@example.com";
```

to an email address you control.

## Publish with GitHub Pages

1. Create a new GitHub repository named `meet-move-thrive`.
2. In VS Code, open the terminal: **Terminal → New Terminal**.
3. Run these commands (replace the URL with your own repository URL):

```bash
git init
git add .
git commit -m "Create Meet Move Thrive website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/meet-move-thrive.git
git push -u origin main
```

4. On GitHub, open the repository.
5. Go to **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch `main`, folder `/ (root)`, then click **Save**.
8. Wait a few minutes. GitHub will show your public website address in the Pages section.

## Project files

- `index.html` — page content and sections
- `styles.css` — layout, colors, typography, responsive design
- `script.js` — menu, event filters, saved interests, and forms
