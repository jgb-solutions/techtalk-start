import { notFound } from "@tanstack/react-router"
import { getAbsoluteUrl, getEpisodeImageUrl, getFileUrl, getSpeakerImageUrl } from "~/utils/files"

import * as data from '~/data'


export function fetchEpisodes() {
  return data.episodes.map(({ image, collectionId, id, title }) => {
    const episodeImageUrl = getEpisodeImageUrl({ field: image, collectionId, modelId: id })

    return {
      imageUrl: episodeImageUrl,
      title,
      id,
    }
  })
}


export async function fetchEpisode(episodeId: string) {
  const episode = data.episodes.find(e => e.id === episodeId)

  if (!episode) throw notFound()

  const episodeImageUrl = getEpisodeImageUrl({
    modelId: episode.id,
    field: episode.image,
    collectionId: episode.collectionId
  })

  const episodeOgImageUrl = getAbsoluteUrl(getFileUrl({
    modelId: episode.id,
    field: episode.image,
    collectionId: episode.collectionId
  }))

  return {
    imageUrl: episodeImageUrl,
    ogImageUrl: episodeOgImageUrl,
    speakers: data.speakers.filter(s => s.episodes.includes(episodeId)).map(({ image, id, collectionId, ...speaker }) => {
      const speakerImageUrl = getSpeakerImageUrl({ modelId: id, field: image, collectionId })
      return {
        imageUrl: speakerImageUrl,
        id,
        name: speaker.name
      }
    }),
    content: episode.content,
    youtube: episode.youtube,
    title: episode.title,
    spotify: episode.spotify,
    date: episode.date,
    description: episode.description
  }
}

export async function fetchSpeakers() {
  return data.speakers.map(({ image, id, collectionId, ...speaker }) => {
    const speakerImageUrl = getSpeakerImageUrl({ modelId: id, field: image, collectionId })

    return {
      bio: '',
      imageUrl: speakerImageUrl,
      name: speaker.name,
      id,
      youtube: speaker.youtube,
      facebook: speaker.facebook,
      instagram: speaker.instagram,
      linkedin: speaker.linkedin,
      x: speaker.x,
      website: speaker.website,
    }
  })
}

export async function fetchSpeaker(speakerId: string) {
  const speaker = data.speakers.find(s => s.id === speakerId)

  if (!speaker) throw notFound()

  const speakerImageUrl = getSpeakerImageUrl({ modelId: speaker.id, field: speaker.image, collectionId: speaker.collectionId })
  const speakerOgImageUrl = getAbsoluteUrl(getFileUrl({ modelId: speaker.id, field: speaker.image, collectionId: speaker.collectionId }))
  const speakerEpisodes = data.episodes.filter(e => e.speakers.includes(speaker.id))

  return {
    ...speaker,
    imageUrl: speakerImageUrl,
    ogImageUrl: speakerOgImageUrl,
    episodes: speakerEpisodes.sort((a, b) => new Date(a.date) < new Date(b.date) ? 1 : -1).map(({ image, id, collectionId, ...episode }) => {
      const episodeImageUrl = getEpisodeImageUrl({ modelId: id, field: image, collectionId })
      return {
        id,
        title: episode.title,
        imageUrl: episodeImageUrl,
        description: episode.description,
      }
    })
  }

}