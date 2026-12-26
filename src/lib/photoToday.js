import { getCollection } from "astro:content";

const photos = await getCollection("photos");

photos.sort((a, b) => a.data.taken.getTime() - b.data.taken.getTime());

const today = Math.floor(Date.now() / (1000 * 60 * 60 * 24));

const photoTodayNumber = today % photos.length;

export const photoToday = photos[photoTodayNumber];