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
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      bachs_webhook_events: {
        Row: {
          event_created_at: string | null
          id: string
          outcome: string | null
          payload: NonNullable<Json>
          processed_at: string | null
          received_at: string
          type: string
        }
        ComputedFields: never
        Insert: {
          event_created_at?: string | null
          id: string
          outcome?: string | null
          payload: NonNullable<Json>
          processed_at?: string | null
          received_at?: string
          type: string
        }
        Update: {
          event_created_at?: string | null
          id?: string
          outcome?: string | null
          payload?: NonNullable<Json>
          processed_at?: string | null
          received_at?: string
          type?: string
        }
        Relationships: []
      }
      consultation_requests: {
        Row: {
          budget: string
          challenge: string
          company: string
          created_at: string
          email: string
          id: string
          name: string
          notes: string
          revenue: string
          service: string
          submission_id: string
          timeline: string
          traffic: string
          website: string
        }
        ComputedFields: never
        Insert: {
          budget: string
          challenge: string
          company: string
          created_at?: string
          email: string
          id?: string
          name: string
          notes?: string
          revenue: string
          service: string
          submission_id: string
          timeline: string
          traffic: string
          website: string
        }
        Update: {
          budget?: string
          challenge?: string
          company?: string
          created_at?: string
          email?: string
          id?: string
          name?: string
          notes?: string
          revenue?: string
          service?: string
          submission_id?: string
          timeline?: string
          traffic?: string
          website?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          attempts: number
          created_at: string
          error: string | null
          id: string
          provider_id: string | null
          recipient: string
          status: string
          submission_id: string
          submission_type: string
          template: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          error?: string | null
          id?: string
          provider_id?: string | null
          recipient: string
          status?: string
          submission_id: string
          submission_type: string
          template: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          error?: string | null
          id?: string
          provider_id?: string | null
          recipient?: string
          status?: string
          submission_id?: string
          submission_type?: string
          template?: string
          updated_at?: string
        }
        Relationships: []
      }
      free_audit_requests: {
        Row: {
          biggest_problem: string
          brand_name: string
          consent: boolean
          created_at: string
          email: string
          help_with: string[]
          id: string
          name: string
          phone: string
          revenue: string
          sells: string
          shopify_url: string
          traffic: string
          valuable_outcome: string
        }
        ComputedFields: never
        Insert: {
          biggest_problem?: string
          brand_name: string
          consent: boolean
          created_at?: string
          email: string
          help_with?: string[]
          id: string
          name: string
          phone?: string
          revenue?: string
          sells: string
          shopify_url: string
          traffic?: string
          valuable_outcome?: string
        }
        Update: {
          biggest_problem?: string
          brand_name?: string
          consent?: boolean
          created_at?: string
          email?: string
          help_with?: string[]
          id?: string
          name?: string
          phone?: string
          revenue?: string
          sells?: string
          shopify_url?: string
          traffic?: string
          valuable_outcome?: string
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          created_at: string
          email: string
          id: string
          source: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          source?: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          source?: string
        }
        Relationships: []
      }
      store_applications: {
        Row: {
          amount: number | null
          answers: NonNullable<Json>
          bachs_charge_id: string | null
          bachs_checkout_id: string | null
          bachs_checkout_url: string | null
          brand_name: string
          checkout_attempts: number
          country: string
          created_at: string
          currency: string
          email: string
          id: string
          last_payment_error: string | null
          name: string
          niche: string
          order_reference: string | null
          package_id: string
          paid_at: string | null
          payment_status: string
          price_usd: number
          refunded_at: string | null
          token_hash: string
          updated_at: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          answers: NonNullable<Json>
          bachs_charge_id?: string | null
          bachs_checkout_id?: string | null
          bachs_checkout_url?: string | null
          brand_name: string
          checkout_attempts?: number
          country: string
          created_at?: string
          currency?: string
          email: string
          id: string
          last_payment_error?: string | null
          name: string
          niche: string
          order_reference?: string | null
          package_id: string
          paid_at?: string | null
          payment_status?: string
          price_usd: number
          refunded_at?: string | null
          token_hash: string
          updated_at?: string
          whatsapp: string
        }
        Update: {
          amount?: number | null
          answers?: NonNullable<Json>
          bachs_charge_id?: string | null
          bachs_checkout_id?: string | null
          bachs_checkout_url?: string | null
          brand_name?: string
          checkout_attempts?: number
          country?: string
          created_at?: string
          currency?: string
          email?: string
          id?: string
          last_payment_error?: string | null
          name?: string
          niche?: string
          order_reference?: string | null
          package_id?: string
          paid_at?: string | null
          payment_status?: string
          price_usd?: number
          refunded_at?: string | null
          token_hash?: string
          updated_at?: string
          whatsapp?: string
        }
        Relationships: []
      }
      store_order_checkouts: {
        Row: {
          amount: number
          application_id: string
          checkout_id: string
          checkout_url: string
          created_at: string
          currency: string
          expires_at: string | null
          reference: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          application_id: string
          checkout_id: string
          checkout_url: string
          created_at?: string
          currency: string
          expires_at?: string | null
          reference: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          application_id?: string
          checkout_id?: string
          checkout_url?: string
          created_at?: string
          currency?: string
          expires_at?: string | null
          reference?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_order_checkouts_application_id_fkey"
            columns: ["application_id"]
            isOneToOne: false
            referencedRelation: "store_applications"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin"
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
    Enums: {
      app_role: ["admin"],
    },
  },
} as const
