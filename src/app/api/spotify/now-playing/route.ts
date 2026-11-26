import { NextResponse } from "next/server";
import { spotifyFetch } from "@/lib/spotify";

export async function GET() {
  try {
    const response = await spotifyFetch("/me/player/currently-playing");

    // If a track is actively playing or paused in the active session
    if (response && response.status === 200) {
      const song = await response.json();
      if (song?.item) {
        return NextResponse.json({
          isPlaying: Boolean(song.is_playing),
          isRecent: false,
          title: song.item.name,
          artist: song.item.artists
            .map((a: { name: string }) => a.name)
            .join(", "),
          album: song.item.album.name,
          albumImageUrl: song.item.album.images?.[0]?.url ?? "",
          songUrl: song.item.external_urls?.spotify ?? "",
          progressMs: song.progress_ms ?? 0,
          durationMs: song.item.duration_ms ?? 0,
        });
      }
    }

    // Fallback to Spotify Recently Played so the user's real last-played Spotify song shows up
    const recentRes = await spotifyFetch(
      "/me/player/recently-played?limit=1",
    );
    if (recentRes && recentRes.status === 200) {
      const recentData = await recentRes.json();
      const lastItem = recentData?.items?.[0]?.track;
      if (lastItem) {
        return NextResponse.json({
          isPlaying: false,
          isRecent: true,
          title: lastItem.name,
          artist: lastItem.artists
            .map((a: { name: string }) => a.name)
            .join(", "),
          album: lastItem.album?.name ?? "",
          albumImageUrl: lastItem.album?.images?.[0]?.url ?? "",
          songUrl: lastItem.external_urls?.spotify ?? "",
          progressMs: 0,
          durationMs: lastItem.duration_ms ?? 0,
        });
      }
    }

    return NextResponse.json({ isPlaying: false });
  } catch (error) {
    console.error("Error fetching currently playing:", error);
    return NextResponse.json({ isPlaying: false }, { status: 500 });
  }
}
