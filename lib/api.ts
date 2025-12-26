// API client for JSONPlaceholder

import type { Post, User, Comment } from "./types"

const BASE_URL = "https://jsonplaceholder.typicode.com"

async function fetchAPI<T>(endpoint: string): Promise<T> {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      cache: "no-store",
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`)
    }

    return response.json()
  } catch (error) {
    console.error(`Failed to fetch ${endpoint}:`, error)
    throw error
  }
}

export async function fetchPosts(): Promise<Post[]> {
  return fetchAPI<Post[]>("/posts")
}

export async function fetchPostById(id: number): Promise<Post> {
  return fetchAPI<Post>(`/posts/${id}`)
}

export async function fetchUsers(): Promise<User[]> {
  return fetchAPI<User[]>("/users")
}

export async function fetchUserById(id: number): Promise<User> {
  return fetchAPI<User>(`/users/${id}`)
}

export async function fetchCommentsByPostId(postId: number): Promise<Comment[]> {
  return fetchAPI<Comment[]>(`/comments?postId=${postId}`)
}

export async function fetchPostsByUserId(userId: number): Promise<Post[]> {
  return fetchAPI<Post[]>(`/posts?userId=${userId}`)
}
