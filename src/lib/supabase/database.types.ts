export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      companies: {
        Row: {
          id: string
          name: string
          email: string
          phone: string | null
          address: string | null
          city: string | null
          postal_code: string | null
          country: string
          logo_url: string | null
          website: string | null
          subscription_status: 'trial' | 'active' | 'past_due' | 'canceled' | 'incomplete'
          trial_ends_at: string | null
          subscription_starts_at: string | null
          subscription_ends_at: string | null
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          is_active: boolean
          projects_created_count: number
          trial_activated: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['companies']['Row'], 'id' | 'created_at' | 'updated_at' | 'projects_created_count' | 'trial_activated'>
        Update: Partial<Database['public']['Tables']['companies']['Insert']>
      }
      users: {
        Row: {
          id: string
          company_id: string
          role_id: string
          full_name: string
          email: string
          phone: string | null
          avatar_url: string | null
          is_active: boolean
          last_login_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['users']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['users']['Insert']>
      }
      roles: {
        Row: {
          id: string
          name: string
          description: string | null
          can_manage_company: boolean
          can_manage_users: boolean
          can_create_projects: boolean
          can_edit_projects: boolean
          can_delete_projects: boolean
          can_upload_models: boolean
          can_view_analytics: boolean
          can_manage_billing: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['roles']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['roles']['Insert']>
      }
      projects: {
        Row: {
          id: string
          company_id: string
          created_by: string
          title: string
          description: string | null
          client_name: string | null
          client_email: string | null
          client_phone: string | null
          location_address: string | null
          location_lat: number | null
          location_lng: number | null
          status: 'draft' | 'in_progress' | 'completed' | 'archived'
          share_token: string | null
          share_expires_at: string | null
          is_public: boolean
          created_at: string
          updated_at: string
          last_accessed_at: string | null
        }
        Insert: Omit<Database['public']['Tables']['projects']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['projects']['Insert']>
      }
      models: {
        Row: {
          id: string
          company_id: string
          uploaded_by: string
          name: string
          description: string | null
          category: string | null
          file_format: 'gltf' | 'glb' | 'fbx' | 'obj'
          file_path: string
          file_size_bytes: number | null
          thumbnail_url: string | null
          material: string | null
          color: string | null
          height_cm: number | null
          width_cm: number | null
          depth_cm: number | null
          price_per_meter: number | null
          base_price: number | null
          is_active: boolean
          download_count: number
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['models']['Row'], 'id' | 'created_at' | 'updated_at' | 'download_count'>
        Update: Partial<Database['public']['Tables']['models']['Insert']>
      }
      visualizations: {
        Row: {
          id: string
          project_id: string
          model_id: string
          name: string | null
          notes: string | null
          position: Json
          rotation: Json
          scale: Json
          length_meters: number | null
          calculated_price: number | null
          screenshot_url: string | null
          reference_photo_url: string | null
          display_order: number
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['visualizations']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['visualizations']['Insert']>
      }
      analytics: {
        Row: {
          id: string
          company_id: string
          user_id: string | null
          date: string
          projects_created: number
          visualizations_created: number
          models_uploaded: number
          projects_shared: number
          active_users: number
          total_login_count: number
          engagement_score: number
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['analytics']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['analytics']['Insert']>
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      user_company_id: {
        Args: Record<string, never>
        Returns: string
      }
      user_has_permission: {
        Args: { permission_name: string }
        Returns: boolean
      }
    }
    Enums: {
      subscription_status: 'trial' | 'active' | 'past_due' | 'canceled' | 'incomplete'
      project_status: 'draft' | 'in_progress' | 'completed' | 'archived'
      model_format: 'gltf' | 'glb' | 'fbx' | 'obj'
    }
  }
}
