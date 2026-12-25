# Handoff

## Run it
1. Unzip, open the folder in VS Code.
2. `npm install`, then `npm run dev`, then open http://localhost:3000

## Put it on Vercel
1. Push the folder to a GitHub repository.
2. In Vercel choose Add New Project, pick the repository, press Deploy. No settings to change.
3. Add `NEXT_PUBLIC_SITE_URL` with the Vercel address, then redeploy.

## Keep it out of Google until launch
Unless `NEXT_PUBLIC_LAUNCHED` is exactly `true`, the whole site is noindex (a tag on every page and a header on every file) and the sitemap is empty, because the listings are samples. On launch day, set it to `true` in Vercel and redeploy. Any listing still marked `sample: true` stays noindex even then.

## Switch the form on
Until one of these is set, the form tells people to call and does not pretend to send.
- Email: `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`
- Supabase: run `supabase/schema.sql`, then set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`
- WhatsApp buttons appear once `NEXT_PUBLIC_WHATSAPP` is set.

## Ask the client before launch
- The original logo file. The one here was lifted from the video.
- Real listings: photos, prices, sizes, title documents. All six properties and all twelve plots are made up, and their photos are stock.
- Who holds the US real estate licence, and the Nigerian company registration.
- Whether they really offer: live video walks, plot payment plans, short and furnished leases, holding a plot on request. The copy says so.
- A trademark check on the name. The Crown Estate is an existing UK property body.
- A lawyer's read of the buying guide, the five papers and the privacy page.
- Written permission to use the people and houses in the ad as pictures.

## Paste this into Claude Code to start
> Read CLAUDE.md and HANDOFF.md. Run the site, open it at 390 x 844 and 1440 x 900, and scroll every page so you know how it behaves. Do not change the design. Then list what is still sample data.

## Paste this for the next stage, once the client says yes
> Move listings from `content/properties.ts` into Supabase with the same field names, plus a photos bucket. Row level security on: the public can read published listings, only signed-in staff can write. Add `/admin` with sign-in, create, edit, publish and unpublish for listings, a plots editor, and an enquiries inbox reading the `enquiries` table with a status. Keep the public pages static with revalidation when a listing is saved.

## Re-render the land-to-home sequence
Needs Blender 5 as a Python module (`pip install bpy`), or run the scripts with your Blender's own Python. Raise the numbers on a machine with a graphics card.
- `python blender/build.py 72 1080 24 renders/build` (frames, width, samples, folder)
- `python blender/to_webp.py renders/build`
