export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, any>
  type: string
  created_at: string
  modified_at: string
}

export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface Character extends CosmicObject {
  type: 'characters'
  metadata: {
    real_name?: string
    photo?: CosmicImage
    affiliation?: string
    powers?: string | string[]
    biography?: string
  }
}

export interface Series extends CosmicObject {
  type: 'series'
  metadata: {
    cover_image?: CosmicImage
    universe?: string
    description?: string
    start_year?: string | number
  }
}

export interface Comic extends CosmicObject {
  type: 'comics'
  metadata: {
    cover_image?: CosmicImage
    issue_number?: string | number
    series?: Series
    release_date?: string
    writer?: string
    artist?: string
    synopsis?: string
    featured_characters?: Character[]
  }
}

export interface CosmicResponse<T> {
  objects: T[]
  total: number
  limit?: number
  skip?: number
}