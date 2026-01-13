const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const REDIRECT_URI = process.env.REDIRECT_URI;

export default async function AuthPage({ searchParams }) {
	const { code } = await searchParams;
	console.log("code", code);

	const response = await fetch("https://accounts.spotify.com/api/token", {
		method: "POST",
		headers: {
			"content-type": "application/x-www-form-urlencoded",
			"Authorization": `Basic ${btoa(CLIENT_ID + ":" + CLIENT_SECRET)}`
		},
		body: `code=${code}&redirect_uri=${REDIRECT_URI}&grant_type=authorization_code`
	});

	console.log("response", response);


	return null;
}