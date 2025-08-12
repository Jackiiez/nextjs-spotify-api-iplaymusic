"use server";
import {cookies} from "next/headers";
import { redirect } from "next/navigation";
export async function GET(request) {

    const cookieStore = await cookies();
	const code = request.nextUrl.searchParams.get("code");

	const response = await fetch(`https://accounts.spotify.com/api/token`, {
		method: "POST",
		headers: {
			"Content-Type": "application/x-www-form-urlencoded",
			"Authorization":
				`Basic ${btoa(process.env.CLIENT_ID + ":" + process.env.CLIENT_SECRET)}`
		},
		body: `grant_type=authorization_code`
			+ `&code=${code}`
			+ `&redirect_uri=${process.env.CALLBACK_URL}`
	});

	const data = await response.json();



	console.log("data", data.access_token);


	//access token
cookieStore.set({
		name: "ipm_access_token",
		value: data.access_token,
        maxAge: data.expires_in
	});

	//refresh access token(genopfriske access token som vare en time men refresh token vare 30 dage nu) vis den her udløber skal man logge ind efter en time
	cookieStore.set({
		name: "ipm_refresh_token",
		value: data.access_token,
        maxAge: 60 * 60 * 24 * 30
	});

    redirect("/");
}