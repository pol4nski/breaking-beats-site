export type SessionSourceType = "upload" | "embed";

export type EmbedProvider = "soundcloud" | "mixcloud" | "youtube" | "external";

export interface SessionRecord {
  id: string;
  title: string;
  subtitle?: string;
  genre: string;
  bpm?: number | null;
  durationLabel?: string;
  durationSeconds?: number | null;
  recordedAt: string;
  venue?: string;
  description?: string;
  tracklist?: string[];
  sourceType: SessionSourceType;
  mimeType?: string;
  totalSize?: number;
  chunkSize?: number;
  chunkCount?: number;
  audioUrl?: string;
  embedUrl?: string;
  embedProvider?: EmbedProvider;
  embedSrc?: string;
  hasCover?: boolean;
  coverUrl?: string;
  featured?: boolean;
  createdAt: string;
}

export const SESSIONS_STORE_NAME = "bb-sessions";
export const MEDIA_STORE_NAME = "bb-media";
export const MAX_CHUNK_BYTES = 3_500_000;
export const STREAM_WINDOW_BYTES = 2 * 1024 * 1024;
