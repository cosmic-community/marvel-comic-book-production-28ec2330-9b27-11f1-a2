import { createBucketClient } from '@cosmicjs/sdk'
import type { Comic, Series, Character } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean')
    return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export function normalizeToArray(field: unknown): string[] {
  if (Array.isArray(field)) {
    return field.map((f) => getMetafieldValue(f)).filter(Boolean)
  }
  if (typeof field === 'string' && field.length > 0) {
    return field
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  }
  return []
}

// ---------- Comics ----------

export async function getComics(): Promise<Comic[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'comics' })
      .props(['id', 'slug', 'title', 'metadata', 'created_at'])
      .depth(1)

    const comics = response.objects as Comic[]
    return comics.sort((a, b) => {
      const dateA = new Date(a.metadata?.release_date || '').getTime()
      const dateB = new Date(b.metadata?.release_date || '').getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch comics')
  }
}

export async function getFeaturedComics(limit = 4): Promise<Comic[]> {
  const comics = await getComics()
  return comics.slice(0, limit)
}

export async function getComicBySlug(slug: string): Promise<Comic | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'comics', slug })
      .props(['id', 'slug', 'title', 'metadata', 'created_at'])
      .depth(1)

    return response.object as Comic
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch comic')
  }
}

export async function getComicsBySeriesId(seriesId: string): Promise<Comic[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'comics', 'metadata.series': seriesId })
      .props(['id', 'slug', 'title', 'metadata', 'created_at'])
      .depth(1)

    return response.objects as Comic[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch comics for series')
  }
}

export async function getComicsByCharacterId(
  characterId: string
): Promise<Comic[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'comics', 'metadata.featured_characters': characterId })
      .props(['id', 'slug', 'title', 'metadata', 'created_at'])
      .depth(1)

    return response.objects as Comic[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch comics for character')
  }
}

// ---------- Series ----------

export async function getAllSeries(): Promise<Series[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'series' })
      .props(['id', 'slug', 'title', 'metadata', 'created_at'])
      .depth(1)

    const series = response.objects as Series[]
    return series.sort((a, b) => {
      const yearA = Number(a.metadata?.start_year) || 0
      const yearB = Number(b.metadata?.start_year) || 0
      return yearB - yearA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch series')
  }
}

export async function getFeaturedSeries(limit = 3): Promise<Series[]> {
  const series = await getAllSeries()
  return series.slice(0, limit)
}

export async function getSeriesBySlug(slug: string): Promise<Series | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'series', slug })
      .props(['id', 'slug', 'title', 'metadata', 'created_at'])
      .depth(1)

    return response.object as Series
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch series')
  }
}

// ---------- Characters ----------

export async function getCharacters(): Promise<Character[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'characters' })
      .props(['id', 'slug', 'title', 'metadata', 'created_at'])
      .depth(1)

    return response.objects as Character[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch characters')
  }
}

export async function getCharacterBySlug(
  slug: string
): Promise<Character | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'characters', slug })
      .props(['id', 'slug', 'title', 'metadata', 'created_at'])
      .depth(1)

    return response.object as Character
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch character')
  }
}