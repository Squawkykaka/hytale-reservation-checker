# hytale status checker bot

A discord bot which allows you to check username reservation status for hytale accounts

## how it works

it makes a web request to `https://accounts.hytale.com/api/account/username-reservations/availability?username=example`, with the cookie from a signed in hytale account.
if the reply is `200` the username is free, and if it is `400` it is taken.
