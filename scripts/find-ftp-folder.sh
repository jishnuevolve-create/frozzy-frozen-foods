#!/usr/bin/env bash
# Prints "dir=<folder>" for the Hostinger folder that serves $DOMAIN.
# FTP accounts can open at the account root, the domain folder or public_html.
# Needs FTP_HOST, FTP_USER, FTP_PASS and DOMAIN.
set -uo pipefail
fail() { echo "::error::$1" >&2; exit 1; }

FTP_HOST="${FTP_HOST#ftp://}"; FTP_HOST="${FTP_HOST%/}"
[ -n "$FTP_HOST" ] && [ -n "$FTP_USER" ] && [ -n "$FTP_PASS" ] || fail "One of the three HOSTINGER_FTP_ secrets is missing."

esc() { local s="${1//\\/\\\\}"; printf '%s' "${s//\"/\\\"}"; }
# Shared hosting certificates rarely match the FTP host name, hence --insecure:
# the connection is still encrypted. Login goes via stdin, not the command line.
list() {
  printf 'user = "%s:%s"\n' "$(esc "$FTP_USER")" "$(esc "$FTP_PASS")" |
    curl -sS --config - --ssl-reqd --insecure --connect-timeout 30 --list-only "ftp://$FTP_HOST/$1" | tr -d '\r'
}
has() { grep -qxF -- "$2" <<<"$1"; }

root=$(list "") || fail "Could not log in to Hostinger FTP. Check the host, username and password secrets."
if has "$root" domains; then
  has "$(list domains/)" "$DOMAIN" || fail "Logged in, but there is no domains/$DOMAIN folder. Check HOSTINGER_DOMAIN."
  dir="domains/$DOMAIN/public_html/"
elif has "$root" public_html; then
  dir="public_html/"
else
  dir="" # the account opens directly inside the website folder
fi

files=$(list "$dir") || fail "Logged in, but could not open /$dir"
if has "$files" index.php || has "$files" wp-config.php; then
  fail "/$dir already holds another website (PHP/WordPress). Back it up and remove it first; nothing was changed."
fi
echo "Uploading to /$dir" >&2
echo "dir=./$dir"
