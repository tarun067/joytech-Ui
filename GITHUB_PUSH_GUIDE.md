# GitHub Push Checklist

## ✅ Files to Include in Git

### Root Level
- [x] `.gitignore` - Prevents build artifacts from being tracked
- [x] `README.md` - Project documentation
- [x] `.github/` - GitHub actions/workflows (if any)

### Frontend Directory
- [x] `src/` - All source code
  - `app/` - Angular components, services, models
  - `assets/` - Static files (images, data)
  - `styles.scss` - Global styles
  - `main.ts` - Application entry point
  
- [x] Configuration Files
  - `angular.json` - Angular CLI config
  - `tsconfig.json` - TypeScript config
  - `tsconfig.app.json` - App-specific TS config
  - `package.json` - Dependencies list
  - `.gitignore` - Frontend-specific ignores

### Specifications
- [x] `specs/` - All specification documents
  - `spec.md` - Feature specifications
  - `plan.md` - Project plan
  - `data-model.md` - Data structure documentation
  - `research.md` - Research findings
  - `tasks.md` - Task breakdown
  - `checklists/` - Implementation checklists

## ❌ Files to Exclude from Git

### Build & Cache
```
node_modules/
.angular/
dist/
build/
.cache/
babel-webpack/
```

### IDE & Environment
```
.vscode/
.idea/
.env
.env.local
*.suo
*.sln
```

### Logs & Temporary Files
```
*.log
npm-debug.log*
yarn-debug.log*
.DS_Store
Thumbs.db
```

### Dependency Locks (if using npm install)
```
package-lock.json  (If auto-generated, can exclude)
yarn.lock
```

## 🔍 Before Pushing to GitHub

### Step 1: Verify .gitignore is Working
```bash
cd joytech-Ui
git status
```

**Expected Output**: Should NOT show:
- ❌ `node_modules/`
- ❌ `.angular/`
- ❌ `dist/`
- ❌ `babel-webpack/`
- ❌ `*.log`

**Should show only**:
- ✅ `README.md`
- ✅ `.gitignore`
- ✅ `frontend/src/`
- ✅ `frontend/package.json`
- ✅ `specs/`

### Step 2: Stage Only Relevant Files
```bash
# Option 1: Stage all tracked files (recommended if .gitignore is set up)
git add .

# Option 2: Stage specific directories
git add frontend/src/ frontend/package.json frontend/angular.json
git add frontend/tsconfig.json frontend/.gitignore
git add specs/ README.md .gitignore
```

### Step 3: Verify Staged Files
```bash
git diff --cached --stat
```

Check that NO compiled/cache files are included:
- ✅ `frontend/src/app/pages/home/home.component.ts`
- ✅ `frontend/src/assets/data/products.json`
- ❌ `frontend/.angular/...`
- ❌ `frontend/node_modules/...`

### Step 4: Commit
```bash
git commit -m "Initial commit: B2B product catalog with ecommerce features"
```

### Step 5: Push to GitHub
```bash
git branch -M main
git remote add origin https://github.com/yourusername/joytech-Ui.git
git push -u origin main
```

## 📋 File Size Check

Run this to see largest files being tracked:
```bash
git ls-files -z | xargs -0 du -h | sort -rh | head -20
```

Should be reasonable sizes (not 50MB+ files)

## 🛠️ Cleanup Commands

If you already pushed large files:

```bash
# Remove from Git history (careful!)
git filter-branch --tree-filter 'rm -rf node_modules .angular' -- --all

# Force push (use with caution)
git push origin --force --all
```

## ✨ Recommended .gitignore Addition

For extra safety, add to `frontend/.gitignore`:
```
# Ensure these are never tracked
/node_modules/
/.angular/
/dist/
/build/
.cache/
.parcel-cache/
babel-webpack/
.babel-cache/
```

## 📊 Expected Repository Size

After proper .gitignore setup:
- **With node_modules**: ~500MB-1GB
- **Without node_modules**: ~5-20MB ✅ (This is what we want)

---

**Last Updated**: December 27, 2025
