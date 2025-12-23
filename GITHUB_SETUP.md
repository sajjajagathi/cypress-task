# GitHub Setup Guide

Follow these steps to push your Cypress automation project to GitHub.

## Step 1: Configure Git (if not already done)

Run these commands in your terminal (replace with your actual name and email):

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Or for this repository only (without --global):

```bash
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

## Step 2: Create Initial Commit

The files are already staged. Create your initial commit:

```bash
git commit -m "Initial commit: Cypress automation framework for Personal Details form testing

- Includes Page Object Model implementation
- Multi-applicant testing support (Ramya Kancharla & Jagathi Sajja)
- Comprehensive test coverage with 125+ test cases
- Custom Cypress commands for reusable operations
- Complete documentation in README.md"
```

## Step 3: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. Fill in the repository details:
   - **Repository name**: `cypress-personal-details-automation` (or your preferred name)
   - **Description**: "Cypress E2E automation framework for Personal Details form testing with Page Object Model"
   - **Visibility**: Select **Public** (as per requirements)
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 4: Connect Local Repository to GitHub

After creating the repository, GitHub will show you commands. Use these commands (replace `YOUR_USERNAME` and `YOUR_REPO_NAME`):

```bash
# Add the remote repository
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push your code
git push -u origin main
```

## Step 5: Verify Upload

1. Go to your GitHub repository page
2. Verify all files are present:
   - ✅ README.md
   - ✅ package.json
   - ✅ cypress.config.js
   - ✅ .gitignore
   - ✅ TEST_CASES.csv
   - ✅ All test files in `cypress/e2e/assesement/`
   - ✅ Page Object Model in `cypress/pages/`
   - ✅ Custom commands in `cypress/support/`

## Quick Command Summary

```bash
# 1. Configure Git (one-time setup)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 2. Create commit
git commit -m "Initial commit: Cypress automation framework for Personal Details form testing"

# 3. Add remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 4. Push to GitHub
git branch -M main
git push -u origin main
```

## Repository Checklist

Before pushing, ensure:
- ✅ README.md is complete with setup instructions
- ✅ .gitignore excludes node_modules, screenshots, videos
- ✅ All test files are included
- ✅ package.json has all dependencies
- ✅ No sensitive data (passwords, API keys) in code
- ✅ Meaningful commit messages

## Notes

- The `.gitignore` file already excludes:
  - `node_modules/`
  - `cypress/screenshots/`
  - `cypress/videos/`
  - Log files and temporary files

- Your README.md already includes:
  - Project overview
  - Setup instructions
  - How to run tests
  - Assumptions and limitations

## Troubleshooting

**If you get "repository not found" error:**
- Check that the repository name and username are correct
- Verify the repository is set to Public
- Make sure you're authenticated with GitHub

**If you get authentication errors:**
- Use GitHub Personal Access Token instead of password
- Or set up SSH keys for authentication

**To update the repository later:**
```bash
git add .
git commit -m "Your commit message"
git push
```

