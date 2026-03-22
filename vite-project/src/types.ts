export interface Link {
  _id: string
  label: string
  url: string
  order: number
}

export interface Comment {
  _id: string
  name: string
  message: string
  createdAt: string
}
