<?php
declare(strict_types=1);

/**
 * Portal secrets template. This file is safe to commit. The filled-in copy is not.
 *
 * Setup
 * 1. Copy this file to ONE of these locations (the first readable file wins):
 *      /home/<cpanel-user>/portal-config.local.php
 *        Preferred. It sits outside the web root, so a site deploy cannot overwrite
 *        or publish it. On this host that is usually /home/windowma/portal-config.local.php
 *      <webroot>/portal-config.local.php
 *      <webroot>/api/portal/config.local.php
 *        Gitignored. Do not build a deploy from a checkout that contains this copy,
 *        because Astro copies the public folder into dist/.
 *    Or skip the file and set the same WM_PORTAL_* names as environment variables
 *    (cPanel MultiPHP INI, or Apache SetEnv). Environment variables fill any
 *    constant this file does not define.
 * 2. Replace every CHANGE_ME value. Empty values and anything starting with
 *    CHANGE_ME are rejected. The portal then returns a configuration error
 *    instead of starting with a built-in password.
 * 3. Rotate the cPanel MySQL password and the portal admin password. Older
 *    revisions of config.php in git history contained live passwords, so those
 *    passwords must be changed in cPanel and here before the portal is used again.
 * 4. Prefer a hash for the portal login. On the server:
 *      php -r "echo password_hash('your-new-password', PASSWORD_DEFAULT), PHP_EOL;"
 *    Put the result in WM_PORTAL_APP_PASS_HASH and set WM_PORTAL_APP_PASS to ''.
 *    The hash is checked first. A CHANGE_ME placeholder is never accepted as a password.
 * 5. Lock the file down, for example: chmod 600 portal-config.local.php
 * 6. Confirm https://windowmaintenance.co.nz/api/portal/health.php returns db: true.
 *
 * Never commit the filled-in file.
 */

define('WM_PORTAL_DB_HOST', 'CHANGE_ME_DB_HOST');
define('WM_PORTAL_DB_NAME', 'CHANGE_ME_DB_NAME');
define('WM_PORTAL_DB_USER', 'CHANGE_ME_DB_USER');
define('WM_PORTAL_DB_PASS', 'CHANGE_ME_DB_PASSWORD');
define('WM_PORTAL_APP_USER', 'CHANGE_ME_PORTAL_USERNAME');
define('WM_PORTAL_APP_PASS', 'CHANGE_ME_PORTAL_PASSWORD');
define('WM_PORTAL_APP_PASS_HASH', '');
define('WM_PORTAL_SESSION_DAYS', 30);
