# JOBBOOKED — Complete Visual & Design Bundle

**Tagline:** Get found. Get trusted. Get booked.

JobBooked is a premium, conversion-first website system for local home-service businesses, starting with HVAC and plumbing and designed to expand to additional trades.

## What is included

- Premium brand identity and logo SVGs
- 4K-ready procedural hero/background artwork
- Responsive UI kit previews
- Dashboard preview
- 30+ reusable service/system SVG icons
- Design tokens in JSON + CSS
- Site architecture and conversion strategy
- Implementation guidance
- Claim-verification checklist
- AI image prompts for photorealistic client-safe imagery
- Social and Open Graph graphics
- Asset manifest
- Windows PowerShell and Python ZIP packaging scripts
- Local HTML preview

## Important scope note

This bundle contains production-ready brand, vector, layout, token, documentation and reusable visual assets. Photorealistic service photography is supplied as **generation prompts**, not fabricated client photography. This is intentional: real client websites should use licensed/authorized photographs or freshly generated images whose usage rights are suitable for the final project.

## Quick preview

Open `preview/index.html` in a browser.

## Recommended integration

For a React/Vite/Tailwind build, copy:

- `brand/colors/colors.css`
- `config/design-tokens/tokens.css`
- `icons/`
- `assets/`
- `ui/`

Use the design-token JSON as the source of truth for theme variables.

## 4K usage

The bundle includes 3840×2160 hero/background JPG and PNG assets where applicable. On production websites, serve responsive variants instead of sending the 4K image to every device.

## Demo content

All numbers, ratings, review names and claims shown in preview assets are **demo content**. They must be replaced and verified before a client site goes live.

## Generate the missing photography

Use the prompts under `ai-image-prompts/` in Gemini Image or another image generator. Keep the same JobBooked visual direction, then export responsive versions in AVIF/WebP.

## Create a ZIP yourself

Windows PowerShell:

```powershell
./scripts/package-bundle/package.ps1
```

Python:

```powershell
python ./scripts/package-bundle/package.py
```

## Quality-control checklist

Before client delivery:

- Replace all demo imagery
- Verify every review, number and credential
- Verify service areas
- Verify legal text
- Verify phone, email and booking integration
- Test forms end-to-end
- Test mobile at 320–430px widths
- Test keyboard navigation
- Test reduced-motion behavior
- Compress images and enable responsive sources
- Confirm analytics and conversion tracking

## Visual goal

The product should feel **expensive, trustworthy, modern, distinctive and fast**, while remaining practical for real local businesses.
