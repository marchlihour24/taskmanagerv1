export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      tasks: {
        Row: {
          id: string
          created_at: string
          title: string
          description: string | null
          status: string
          created_by: string
          assigned_to: string | null
          due_date: string | null
        }
        Insert: {
          id?: string
          created_at?: string
          title: string
          description?: string | null
          status?: string
          created_by?: string
          assigned_to?: string | null
          due_date?: string | null
        }
        Update: {
          id?: string
          created_at?: string
          title?: string
          description?: string | null
          status?: string
          created_by?: string
          assigned_to?: string | null
          due_date?: string | null
        }
      }
      users: {
        Row: {
          id: string
          created_at: string
          email: string
          name: string
          role: 'user' | 'guest'
        }
        Insert: {
          id?: string
          created_at?: string
          email: string
          name: string
          role?: 'user' | 'guest'
        }
        Update: {
          id?: string
          created_at?: string
          email?: string
          name?: string
          role?: 'user' | 'guest'
        }
      }
    }
  }
}
