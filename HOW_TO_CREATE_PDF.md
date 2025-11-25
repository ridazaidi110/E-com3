# How to Convert Documentation to PDF

## Method 1: Using Online Tools (Easiest)

1. Open the file `WEBSITE_DOCUMENTATION.md` in any text editor
2. Copy all the content
3. Go to one of these online converters:
   - **Markdown to PDF**: https://www.markdowntopdf.com/
   - **Dillinger**: https://dillinger.io/ (has export to PDF option)
   - **StackEdit**: https://stackedit.io/ (has export to PDF option)
4. Paste the content and export as PDF

## Method 2: Using VS Code Extension

1. Install "Markdown PDF" extension in VS Code
2. Open `WEBSITE_DOCUMENTATION.md`
3. Right-click → "Markdown PDF: Export (pdf)"
4. PDF will be generated in the same folder

## Method 3: Using Browser Print (Recommended)

1. Open `WEBSITE_DOCUMENTATION.md` in VS Code
2. Install "Markdown Preview Enhanced" extension
3. Open preview (Ctrl+Shift+V)
4. Right-click in preview → "Open in Browser"
5. In browser, press Ctrl+P (Print)
6. Select "Save as PDF" as destination
7. Click Save

## Method 4: Using Pandoc (Advanced)

If you have Pandoc installed:

```bash
pandoc WEBSITE_DOCUMENTATION.md -o WEBSITE_DOCUMENTATION.pdf --pdf-engine=xelatex
```

## Method 5: Using GitHub/GitLab

1. Push the markdown file to GitHub/GitLab
2. View the file on GitHub/GitLab (it renders nicely)
3. Use browser print (Ctrl+P) → Save as PDF

---

**Recommended**: Use Method 3 (Browser Print) as it gives the best formatting and is easiest to use.

