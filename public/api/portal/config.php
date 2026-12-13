<?php
declare(strict_types=1);

if (basename(__FILE__) === basename((string)($_SERVER['SCRIPT_FILENAME'] ?? ''))) {
    http_response_code(403);
    exit('Forbidden');
}

/**
 * Portal credentials come only from environment variables and/or an untracked
 * local file. There are no password defaults in this file.
 *
 * Local file search order (first readable file is loaded; constants it defines
 * win over environment variables):
 * 1. <parent of web root>/portal-config.local.php
 *    On cPanel this is typically /home/<user>/portal-config.local.php
 * 2. <web root>/portal-config.local.php
 * 3. config.local.php in this directory
 *
 * Copy config.local.example.php, replace every CHANGE_ME value, and keep the
 * filled file out of git. Rotate any database or portal password that was ever
 * committed.
 */

function wm_portal_env(string $key): string
{
    $candidates = [];
    $fromGetenv = getenv($key);
    if ($fromGetenv !== false && $fromGetenv !== null) {
        $candidates[] = $fromGetenv;
    }
    if (array_key_exists($key, $_SERVER)) {
        $candidates[] = $_SERVER[$key];
    }
    if (array_key_exists($key, $_ENV)) {
        $candidates[] = $_ENV[$key];
    }

    foreach ($candidates as $value) {
        $trimmed = trim((string)$value);
        if ($trimmed !== '') {
            return $trimmed;
        }
    }

    return '';
}

function wm_portal_setting_missing(string $value): bool
{
    $value = trim($value);
    return $value === '' || str_starts_with($value, 'CHANGE_ME');
}

$wmPortalConfigFiles = [
    dirname(__DIR__, 3) . '/portal-config.local.php',
    dirname(__DIR__, 2) . '/portal-config.local.php',
    __DIR__ . '/config.local.php',
];

foreach ($wmPortalConfigFiles as $wmPortalConfigFile) {
    if (is_file($wmPortalConfigFile) && is_readable($wmPortalConfigFile)) {
        require_once $wmPortalConfigFile;
        break;
    }
}

function wm_portal_define(string $name): void
{
    if (!defined($name)) {
        define($name, wm_portal_env($name));
    }
}

wm_portal_define('WM_PORTAL_DB_HOST');
wm_portal_define('WM_PORTAL_DB_NAME');
wm_portal_define('WM_PORTAL_DB_USER');
wm_portal_define('WM_PORTAL_DB_PASS');
wm_portal_define('WM_PORTAL_APP_USER');
wm_portal_define('WM_PORTAL_APP_PASS');
wm_portal_define('WM_PORTAL_APP_PASS_HASH');

if (!defined('WM_PORTAL_SESSION_DAYS')) {
    $wmPortalSessionDays = (int)wm_portal_env('WM_PORTAL_SESSION_DAYS');
    define('WM_PORTAL_SESSION_DAYS', $wmPortalSessionDays > 0 ? $wmPortalSessionDays : 30);
}

function wm_portal_missing_settings(): array
{
    $missing = [];
    $required = [
        'WM_PORTAL_DB_HOST' => (string)WM_PORTAL_DB_HOST,
        'WM_PORTAL_DB_NAME' => (string)WM_PORTAL_DB_NAME,
        'WM_PORTAL_DB_USER' => (string)WM_PORTAL_DB_USER,
        'WM_PORTAL_DB_PASS' => (string)WM_PORTAL_DB_PASS,
        'WM_PORTAL_APP_USER' => (string)WM_PORTAL_APP_USER,
    ];

    foreach ($required as $key => $value) {
        if (wm_portal_setting_missing($value)) {
            $missing[] = $key;
        }
    }

    $hasPassword = !wm_portal_setting_missing((string)WM_PORTAL_APP_PASS);
    $hasHash = !wm_portal_setting_missing((string)WM_PORTAL_APP_PASS_HASH);
    if (!$hasPassword && !$hasHash) {
        $missing[] = 'WM_PORTAL_APP_PASS or WM_PORTAL_APP_PASS_HASH';
    }

    return $missing;
}
