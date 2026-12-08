import dns from "node:dns";
import net from "node:net";
import express from "express";
import cors from "cors";
import "dotenv/config";

// Avoid Node's 250ms dual-stack connect timeout failing on IPv4 fallback when IPv6 is unreachable.
dns.setDefaultResultOrder("ipv4first");
net.setDefaultAutoSelectFamily(false);

const app = express();
const PORT = 3001;

app.use(cors());

app.get("/api/wakatime", async (_req, res) => {
	try {
		res.setHeader("Cache-Control", "public, max-age=60");

		const oauthToken = process.env.WAKATIME_OAUTH_TOKEN?.trim();

		if (!oauthToken) {
			res.setHeader("Cache-Control", "no-store");
			return res.status(500).json({ error: "Missing WAKATIME_OAUTH_TOKEN" });
		}

		const response = await fetch(
			"https://wakatime.com/api/v1/users/current/stats/last_7_days",
			{
				headers: {
					Authorization: `Bearer ${oauthToken}`,
				},
			}
		);

		const data = await response.json();
		if (!response.ok) {
			res.setHeader("Cache-Control", "no-store");
		}
		return res.status(response.ok ? 200 : response.status).json(data);
	} catch (err) {
		console.error("WakaTime API error:", err);
		res.setHeader("Cache-Control", "no-store");
		res.status(500).json({ error: "Server Error" });
	}
});

app.get("/api/spotify", async (_req, res) => {
	try {
		res.setHeader("Cache-Control", "public, max-age=30");

		const spotify_clientID = process.env.SPOTIFY_CLIENT_ID;
		const spotify_clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
		const spotify_refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

		if (!spotify_clientID || !spotify_clientSecret || !spotify_refreshToken) {
			res.setHeader("Cache-Control", "no-store");
			return res
				.status(500)
				.json({ error: "Missing Spotify environment variables" });
		}
		// Fetch Access Token
		const tokenRes = await fetch("https://accounts.spotify.com/api/token", {
			method: "POST",
			headers: {
				"Content-Type": "application/x-www-form-urlencoded",
				Authorization:
					"Basic " +
					Buffer.from(`${spotify_clientID}:${spotify_clientSecret}`).toString(
						"base64"
					),
			},
			body: new URLSearchParams({
				grant_type: "refresh_token",
				refresh_token: spotify_refreshToken!,
			}),
		});

		if (!tokenRes.ok) {
			res.setHeader("Cache-Control", "no-store");
			const err = await tokenRes.text();
			return res.status(500).json({
				error: "Token refresh failed",
				details: err,
			});
		}

		const { access_token } = await tokenRes.json();

		// Fetch Recently Played
		const recentRes = await fetch(
			"https://api.spotify.com/v1/me/player/recently-played?limit=1",
			{
				headers: {
					Authorization: `Bearer ${access_token}`,
				},
			}
		);

		if (!recentRes.ok) {
			res.setHeader("Cache-Control", "no-store");
			const err = await recentRes.text();
			return res.status(500).json({
				error: "Spotify API failed",
				details: err,
			});
		}

		const data = await recentRes.json();
		const track = data.items?.[0]?.track;
		if (!track) {
			return res.status(200).json({
				error: "No recently played track",
			});
		}

		// Send clean Response
		return res.json({
			name: track.name,
			artists: track.artists.map((a: any) => a.name),
			album: track.album.name,
			image: track.album.images[1]?.url,
			url: track.external_urls.spotify,
		});
	} catch {
		res.setHeader("Cache-Control", "no-store");
		res.status(500).json({ error: "Server Error" });
	}
});

app.listen(PORT, () => {
	console.log(`Server running at http://localhost:${PORT}`);
});
