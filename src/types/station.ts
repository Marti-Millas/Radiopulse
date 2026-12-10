export interface RadioStation {
  stationuuid: string;
  name: string;
  urlResolved: string;
  favicon: string;
  country: string;
  countryCode: string;
  language: string;
  tags: string;
  bitrate: number;
}

export interface FavoriteStation {
  station: RadioStation;
  photoDataUrl?: string;
  note: string;
  savedAt: string;
}