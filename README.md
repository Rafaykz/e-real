# Comm Clothing

Install Node.js 24 or newer. Open a terminal in the extracted folder and run `npm start`. No package installation is required. Open http://localhost:3000 to use the store and its accounts.

## Hosting

Run the same start command on a Node.js host with persistent disk storage. Set `PUBLIC_ORIGIN` to your exact public HTTPS origin (for example, `https://shop.example.com`, without a trailing slash), and `NODE_ENV=production`. Terminate HTTPS at the host or reverse proxy. The server reads the host-provided `PORT`. Use one application instance with its own SQLite database. Set `DATA_DIR` to the persistent volume path. Keep the database and its backups private and preserve them across deployments. Only HTML pages and the assets directory are served publicly. Static-only hosting supports browsing the catalog but the account forms require the server.

## Accounts

Registration signs the customer in. My Account shows the signed-in customer's email and lets them update their name or log out. Sessions expire after seven days. The cart continues to use this browser's local storage.
