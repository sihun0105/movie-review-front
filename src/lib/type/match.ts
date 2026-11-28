export enum Gender {
  // eslint-disable-next-line no-unused-vars
  MALE = 'male',
  // eslint-disable-next-line no-unused-vars
  FEMALE = 'female',
}

export type MatchGenderCondition = 'any' | 'male' | 'female'

export interface MatchPost {
  id: string
  title: string
  userno: number
  author: string
  authorGender: Gender | ''
  genderCondition: MatchGenderCondition
  content: string
  movieTitle: string
  moviePoster?: string
  theaterName: string
  showTime: string
  maxParticipants: number
  currentParticipants: number
  location: string
  createdAt: string
  updatedAt?: string
  deletedAt?: string
}

export interface MatchApplication {
  id: string
  matchPostId: string
  applicantUserno: number
  applicantName: string
  gender: Gender
  message: string
  status: 'pending' | 'accepted' | 'rejected'
  createdAt: string
}

export interface MatchParticipant {
  nickname: string
  image: string
  role: 'host' | 'participant'
}

export interface MatchPostResponse {
  matchPosts: MatchPost[]
  hasNext: boolean
}

export interface CreateMatchPostRequest {
  title: string
  content: string
  movieTitle: string
  movieCd?: number
  theaterName: string
  showTime: string
  maxParticipants: number
  genderCondition: MatchGenderCondition | ''
  location: string
}

export interface ApplyMatchRequest {
  matchPostId: string
  message: string
}
