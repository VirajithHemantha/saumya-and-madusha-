1. Open the Google Sheet, then Extensions > Apps Script.
2. Replace everything in Code.gs with google-apps-script/code.gs and save.
3. Choose `setup` in the function list, press Run and allow access. This creates the RSVP and WISH tabs with headers.
4. Click Deploy > New deployment > Web app.
5. Execute as: Me. Who has access: Anyone.
6. Deploy and copy the Web App URL (it ends in /exec).
7. Set it as `APPS_SCRIPT_URL` in src/config.ts, then redeploy the site.

If you change the script later, use Deploy > Manage deployments > Edit > New version. This keeps the same URL.
