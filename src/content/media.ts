export type SiteImage = {
  src: string;
  alt: string;
};

export type GalleryPhoto = {
  caption: string;
  image?: SiteImage;
};

export type GalleryPhotos = readonly [GalleryPhoto, ...GalleryPhoto[]];
