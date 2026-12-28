# Ember Coffee House

A fictional React and Vite demo. Photos from Unsplash. Prices are in US dollars.

## 1. Open this project
In VS Code choose File > Open Folder and select C:\Coffee Shop Website.
Open Terminal > New Terminal. Check your location with Get-Location.
Keep your Todo project in its own folder.

## 2. Run locally
Dependencies are already installed. On a fresh copy, run npm.cmd ci first.
Run npm.cmd run dev and Ctrl+click the Local link printed by Vite.
Edit drinks in src/main.jsx or colors in src/style.css and save to see changes.
Try Hot and Iced, then resize the browser and try the mobile menu.
Press Ctrl+C in the terminal running Vite to stop it.
Run npm.cmd run build to create dist, then npm.cmd run preview to test that build.

## 3. Save changes with Git
Git is initialized on main. For later changes run these commands in order.

    git status
    git add src/main.jsx src/style.css
    git diff --staged
    git commit -m "Update coffee menu"
    git status

Staging selects changes. A commit saves the staged snapshot locally.
Use git log --oneline to see saved snapshots. Generated folders are ignored.

## 4. Create a GitHub repository
Sign in at https://github.com/new and choose your personal account.
Name it coffee-shop-demo. Private keeps source access limited.
Leave README, license and .gitignore unselected. Click Create repository.
Copy its HTTPS URL. Never share passwords or access tokens.

## 5. Only after push approval
Replace YOUR-USERNAME with your GitHub name. Add origin once.

    git remote add origin https://github.com/YOUR-USERNAME/coffee-shop-demo.git
    git remote -v
    git push -u origin main

Check the URL before pushing. Push uploads local commits to GitHub.
Sign in through the browser if prompted. Refresh GitHub to see the files.
The -u option remembers the branch for future git push commands.

## 6. Only after deployment approval
Use a free Hobby workspace at https://dashboard.render.com/ with no paid extras.
Choose New > Static Site. Connect GitHub and grant access to just coffee-shop-demo.
Select the repository and main branch. Leave Root Directory empty.
Set Build Command to npm ci && npm run build and Publish Directory to dist.
Turn Auto-Deploy off to keep future releases manual. Choose Deploy Static Site.
Stay within included free limits. Stop if asked to buy anything.
The published site will be public even if your repository is private.

## 7. Verify
When Render shows Live, open the exact HTTPS onrender.com link in a private window.
Refresh and check all photos, prices, filters and section links.
Try the link on a phone too. Share that public link for independent verification.
