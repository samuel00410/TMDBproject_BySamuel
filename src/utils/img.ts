const IMG_BASE = "https://media.themoviedb.org/t/p";

export function imgUrl(path: string, size: string = "w220_and_h330_face") {
  return `${IMG_BASE}/${size}${path.startsWith("/") ? path : "/" + path}`;
}

export function posterOf(item: any, size: string = "w220_and_h330_face") {
  return imgUrl(item.poster_path ?? item.backdrop_path, size);
}
