export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      activity: {
        Row: {
          created_at: string
          id: string
          kind: string
          meta: Json | null
          project_id: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          kind: string
          meta?: Json | null
          project_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          kind?: string
          meta?: Json | null
          project_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      comments: {
        Row: {
          author_avatar_initials: string
          author_display_name: string
          body: string
          created_at: string
          id: string
          project_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          author_avatar_initials?: string
          author_display_name?: string
          body: string
          created_at?: string
          id?: string
          project_id: string
          user_id: string
        }
        Update: {
          author_avatar_initials?: string
          author_display_name?: string
          body?: string
          created_at?: string
          id?: string
          project_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      likes: {
        Row: {
          created_at: string
          project_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          project_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          project_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "likes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_initials: string
          bio: string | null
          created_at: string
          display_name: string
          id: string
          location: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_initials?: string
          bio?: string | null
          created_at?: string
          display_name?: string
          id: string
          location?: string | null
        }
        Update: {
          avatar_initials?: string
          bio?: string | null
          created_at?: string
          display_name?: string
          id?: string
          location?: string | null
        }
        Relationships: []
      }
      project_engagement_counts: {
        Row: {
          comment_count: number
          like_count: number
          project_id: string
        }
        ComputedFields: never
        Insert: {
          comment_count?: number
          like_count?: number
          project_id: string
        }
        Update: {
          comment_count?: number
          like_count?: number
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_engagement_counts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: true
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          after_image_url: string | null
          before_image_url: string
          category: string
          co2_saved: number
          cost: string | null
          created_at: string
          creator_avatar_initials: string
          creator_display_name: string
          description: string
          difficulty: string
          id: string
          impact_verified: boolean
          materials: string[]
          slug: string
          time_required: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          after_image_url?: string | null
          before_image_url: string
          category: string
          co2_saved?: number
          cost?: string | null
          created_at?: string
          creator_avatar_initials?: string
          creator_display_name?: string
          description: string
          difficulty: string
          id?: string
          impact_verified?: boolean
          materials?: string[]
          slug: string
          time_required?: string | null
          title: string
          user_id: string
        }
        Update: {
          after_image_url?: string | null
          before_image_url?: string
          category?: string
          co2_saved?: number
          cost?: string | null
          created_at?: string
          creator_avatar_initials?: string
          creator_display_name?: string
          description?: string
          difficulty?: string
          id?: string
          impact_verified?: boolean
          materials?: string[]
          slug?: string
          time_required?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      saves: {
        Row: {
          created_at: string
          project_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          project_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          project_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saves_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      scans: {
        Row: {
          co2_saved: number
          condition: string | null
          created_at: string
          id: string
          impact_verified: boolean
          material: string | null
          object: string
          result: NonNullable<Json>
          user_id: string
        }
        ComputedFields: never
        Insert: {
          co2_saved?: number
          condition?: string | null
          created_at?: string
          id?: string
          impact_verified?: boolean
          material?: string | null
          object: string
          result: NonNullable<Json>
          user_id: string
        }
        Update: {
          co2_saved?: number
          condition?: string | null
          created_at?: string
          id?: string
          impact_verified?: boolean
          material?: string | null
          object?: string
          result?: NonNullable<Json>
          user_id?: string
        }
        Relationships: []
      }
      user_reloop_actions: {
        Row: {
          action_category: string
          action_description: string
          action_title: string
          ai_co2_estimate: string | null
          completed_at: string | null
          condition: string | null
          cost_estimate: string
          created_at: string
          difficulty: string
          id: string
          material: string | null
          object_name: string
          status: string
          sustainability_score: number | null
          time_estimate: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action_category: string
          action_description: string
          action_title: string
          ai_co2_estimate?: string | null
          completed_at?: string | null
          condition?: string | null
          cost_estimate: string
          created_at?: string
          difficulty: string
          id?: string
          material?: string | null
          object_name: string
          status?: string
          sustainability_score?: number | null
          time_estimate: string
          updated_at?: string
          user_id: string
        }
        Update: {
          action_category?: string
          action_description?: string
          action_title?: string
          ai_co2_estimate?: string | null
          completed_at?: string | null
          condition?: string | null
          cost_estimate?: string
          created_at?: string
          difficulty?: string
          id?: string
          material?: string | null
          object_name?: string
          status?: string
          sustainability_score?: number | null
          time_estimate?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_reloop_actions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
