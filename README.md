# hytale status checker bot

A discord bot which allows you to check username reservation status for hytale accounts

## setup

you need to create a discord bot and fill out the `APP_ID`, `DISCORD_TOKEN` and `PUBLIC_KEY` env vars. You also need to get your hytale account's signed in cookie, you need to be careful with this asd anyone who has this can login to your account.

1. go to https://accounts.hytale.com/reserve?token=b59a6c35-f474-4bc1-86f2-13dd20b456cc,
2. open up inspector and go to the network tab
3. fill out a random username in the box
4. look for a requst that looks like
   ![alt text](assets/image.png)
5. click on that request, and in the right sidebar scroll down, and under request headers copy the `Cookie` attribute.
   ![alt text](assets/cookie.png)
6. set `HYTALE_COOKIE` to that value

you can then run by doing `npm run start`

## how it works

it makes a web request to `https://accounts.hytale.com/api/account/username-reservations/availability?username=example`, with the cookie from a signed in hytale account.
if the reply is `200` the username is free, and if it is `400` it is taken.
